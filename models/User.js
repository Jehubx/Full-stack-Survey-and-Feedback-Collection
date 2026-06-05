const mongoose = require("mongoose");
const { Schema } = mongoose;

const UserSchema = new Schema(
  {
    googleId: { type: String, unique: true, sparse: true },
    displayName: { type: String, required: true },
    email: { type: String },
    avatar: { type: String },
    credits: { type: Number, default: 0 },
    surveysCreated: { type: Number, default: 0 },
    surveysCompleted: { type: Number, default: 0 }
  },
  { timestamps: true }
);

mongoose.model("users", UserSchema);
