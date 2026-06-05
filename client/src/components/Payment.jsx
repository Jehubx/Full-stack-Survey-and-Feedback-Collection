import { useState } from "react";
import { FiCreditCard } from "react-icons/fi";
import toast from "react-hot-toast";
import { useCreateStripeSessionMutation } from "../services/api";

function Payment() {
  const [createSession, { isLoading }] = useCreateStripeSessionMutation();
  const [isOpen, setIsOpen] = useState(false);

  const handleAddCredits = async () => {
    try {
      const { sessionId } = await createSession().unwrap();

      const stripe = await window.loadStripe(
        import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
      );

      await stripe.redirectToCheckout({ sessionId });
    } catch (error) {
      toast.error("Failed to initiate payment. Please try again.");
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="btn-secondary gap-2"
      >
        <FiCreditCard className="w-4 h-4" />
        Add Credits
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Add Credits</h3>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mb-6">
          <div className="bg-primary-50 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-primary-700">$5</p>
            <p className="text-gray-600 mt-1">for 5 Credits</p>
            <p className="text-sm text-gray-500 mt-2">Each credit allows you to create one survey</p>
          </div>
        </div>

        <button
          onClick={handleAddCredits}
          disabled={isLoading}
          className="btn-primary w-full justify-center gap-2"
        >
          <FiCreditCard className="w-4 h-4" />
          {isLoading ? "Processing..." : "Pay with Stripe"}
        </button>

        <p className="text-xs text-gray-500 text-center mt-3">
          Secure payment powered by Stripe
        </p>
      </div>
    </div>
  );
}

export default Payment;
