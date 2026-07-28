import mongoose from "mongoose";

const resumeDataSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    resumePath: {
      type: String,
      required: true,
    },
    resumeText: {
      type: String,
      required: true,
    },
    skills: {
      type: [String],
      default: [],
    },
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    versionKey: false,
  }
);

const ResumeData = mongoose.model("ResumeData", resumeDataSchema);

export default ResumeData;