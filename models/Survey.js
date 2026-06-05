const mongoose = require("mongoose");
const { Schema } = mongoose;

const SurveySchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    category: {
      type: String,
      enum: ["product", "service", "event", "general", "other"],
      default: "general"
    },
    questions: [
      {
        text: { type: String, required: true },
        type: {
          type: String,
          enum: ["rating", "text", "multiple-choice", "yes-no"],
          default: "text"
        },
        options: [String],
        required: true
      }
    ],
    createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
    isPublished: { type: Boolean, default: false },
    shareLink: { type: String, unique: true },
    responses: [
      {
        respondent: { type: String },
        answers: [
          {
            questionId: { type: Schema.Types.ObjectId },
            answer: mongoose.Schema.Types.Mixed
          }
        ],
        submittedAt: { type: Date, default: Date.now }
      }
    ],
    expiresAt: { type: Date },
    status: {
      type: String,
      enum: ["draft", "active", "closed"],
      default: "draft"
    }
  },
  { timestamps: true }
);

SurveySchema.index({ shareLink: 1 });
SurveySchema.index({ createdBy: 1 });

mongoose.model("surveys", SurveySchema);
