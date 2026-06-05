const keys = require("../config/keys");
const stripe = require("stripe")(keys.stripeSecretKey);
const auth = require("../middleware/auth");
const NUM_OF_CREDITS_TO_ADD = 5;

module.exports = (app) => {
  app.post("/api/stripe", auth, async (req, res) => {
    try {
      const charge = await stripe.charges.create({
        amount: 500,
        currency: "usd",
        description: "Feedback App - $5 for 5 credits",
        source: req.body.id
      });

      req.user.credits += NUM_OF_CREDITS_TO_ADD;
      const updatedUser = await req.user.save();

      res.json({
        success: true,
        charge: charge.id,
        credits: updatedUser.credits
      });
    } catch (error) {
      console.error("Stripe charge error:", error.message);
      res.status(400).json({ error: "Payment failed. Please try again." });
    }
  });

  app.post("/api/stripe/checkout-session", auth, async (req, res) => {
    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: "Feedback Credits",
                description: "$5 for 5 credits"
              },
              unit_amount: 500
            },
            quantity: 1
          }
        ],
        mode: "payment",
        success_url: `${process.env.CLIENT_URL || "http://localhost:5173"}/surveys?payment=success`,
        cancel_url: `${process.env.CLIENT_URL || "http://localhost:5173"}/surveys?payment=cancelled`,
        metadata: {
          userId: req.user._id.toString()
        }
      });

      res.json({ sessionId: session.id });
    } catch (error) {
      console.error("Stripe session error:", error.message);
      res.status(400).json({ error: "Failed to create checkout session" });
    }
  });
};
