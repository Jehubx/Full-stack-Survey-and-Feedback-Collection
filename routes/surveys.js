const mongoose = require("mongoose");
const auth = require("../middleware/auth");
const crypto = require("crypto");

const Survey = mongoose.model("surveys");

module.exports = (app) => {
  // Get all surveys for current user
  app.get("/api/surveys", auth, async (req, res) => {
    try {
      const surveys = await Survey.find({ createdBy: req.user._id })
        .sort({ createdAt: -1 })
        .select("-responses.answers");

      res.json(surveys);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch surveys" });
    }
  });

  // Get a single survey by ID
  app.get("/api/surveys/:id", auth, async (req, res) => {
    try {
      const survey = await Survey.findOne({
        _id: req.params.id,
        createdBy: req.user._id
      });

      if (!survey) {
        return res.status(404).json({ error: "Survey not found" });
      }

      res.json(survey);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch survey" });
    }
  });

  // Get public survey by share link (no auth required)
  app.get("/api/surveys/public/:shareLink", async (req, res) => {
    try {
      const survey = await Survey.findOne({
        shareLink: req.params.shareLink,
        isPublished: true,
        status: "active"
      }).select("-responses");

      if (!survey) {
        return res.status(404).json({ error: "Survey not found or not available" });
      }

      res.json(survey);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch survey" });
    }
  });

  // Create a new survey
  app.post("/api/surveys", auth, async (req, res) => {
    try {
      const { title, description, category, questions } = req.body;

      if (!title || !questions || questions.length === 0) {
        return res.status(400).json({ error: "Title and at least one question are required" });
      }

      if (req.user.credits < 1) {
        return res.status(402).json({ error: "Insufficient credits. Purchase more to create surveys." });
      }

      const shareLink = crypto.randomBytes(6).toString("hex");

      const survey = new Survey({
        title,
        description: description || "",
        category: category || "general",
        questions,
        createdBy: req.user._id,
        shareLink,
        status: "draft"
      });

      await survey.save();

      // Deduct credit and update user stats
      req.user.credits -= 1;
      req.user.surveysCreated += 1;
      await req.user.save();

      res.status(201).json(survey);
    } catch (error) {
      console.error("Survey creation error:", error.message);
      res.status(500).json({ error: "Failed to create survey" });
    }
  });

  // Update a survey
  app.patch("/api/surveys/:id", auth, async (req, res) => {
    try {
      const survey = await Survey.findOne({
        _id: req.params.id,
        createdBy: req.user._id
      });

      if (!survey) {
        return res.status(404).json({ error: "Survey not found" });
      }

      if (survey.status !== "draft") {
        return res.status(400).json({ error: "Cannot modify published or closed surveys" });
      }

      const allowedUpdates = ["title", "description", "category", "questions", "isPublished", "status", "expiresAt"];
      const updates = {};

      for (const field of allowedUpdates) {
        if (req.body[field] !== undefined) {
          updates[field] = req.body[field];
        }
      }

      Object.assign(survey, updates);
      await survey.save();

      res.json(survey);
    } catch (error) {
      res.status(500).json({ error: "Failed to update survey" });
    }
  });

  // Publish a survey
  app.post("/api/surveys/:id/publish", auth, async (req, res) => {
    try {
      const survey = await Survey.findOne({
        _id: req.params.id,
        createdBy: req.user._id
      });

      if (!survey) {
        return res.status(404).json({ error: "Survey not found" });
      }

      survey.isPublished = true;
      survey.status = "active";
      await survey.save();

      res.json({
        success: true,
        shareLink: `${process.env.CLIENT_URL || "http://localhost:5173"}/survey/${survey.shareLink}`,
        survey
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to publish survey" });
    }
  });

  // Close a survey
  app.post("/api/surveys/:id/close", auth, async (req, res) => {
    try {
      const survey = await Survey.findOne({
        _id: req.params.id,
        createdBy: req.user._id
      });

      if (!survey) {
        return res.status(404).json({ error: "Survey not found" });
      }

      survey.status = "closed";
      await survey.save();

      res.json(survey);
    } catch (error) {
      res.status(500).json({ error: "Failed to close survey" });
    }
  });

  // Delete a survey
  app.delete("/api/surveys/:id", auth, async (req, res) => {
    try {
      const survey = await Survey.findOneAndDelete({
        _id: req.params.id,
        createdBy: req.user._id
      });

      if (!survey) {
        return res.status(404).json({ error: "Survey not found" });
      }

      res.json({ success: true, message: "Survey deleted" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete survey" });
    }
  });

  // Submit a response to a survey (no auth required for public surveys)
  app.post("/api/surveys/:shareLink/respond", async (req, res) => {
    try {
      const survey = await Survey.findOne({
        shareLink: req.params.shareLink,
        isPublished: true,
        status: "active"
      });

      if (!survey) {
        return res.status(404).json({ error: "Survey not found or not accepting responses" });
      }

      const { respondent, answers } = req.body;

      if (!answers || !Array.isArray(answers)) {
        return res.status(400).json({ error: "Answers array is required" });
      }

      survey.responses.push({
        respondent: respondent || "Anonymous",
        answers,
        submittedAt: new Date()
      });

      await survey.save();

      res.json({ success: true, message: "Response submitted successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to submit response" });
    }
  });

  // Get survey analytics
  app.get("/api/surveys/:id/analytics", auth, async (req, res) => {
    try {
      const survey = await Survey.findOne({
        _id: req.params.id,
        createdBy: req.user._id
      });

      if (!survey) {
        return res.status(404).json({ error: "Survey not found" });
      }

      const analytics = {
        totalResponses: survey.responses.length,
        responsesByDate: {},
        questionStats: survey.questions.map((q, index) => {
          const answers = survey.responses.map((r) => r.answers[index]);
          return {
            question: q.text,
            type: q.type,
            responseCount: answers.filter((a) => a !== undefined && a !== null).length
          };
        })
      };

      res.json(analytics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics" });
    }
  });
};
