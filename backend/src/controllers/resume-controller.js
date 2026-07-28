import ResumeData from "../models/resume-data.js";
import { extractTextFromPdf } from "../services/resume-parser.js";
import extractSkills from "../services/extract-skills.js";

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Missing resume file",
      });
    }

    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    console.log("Resume uploaded:", req.file.path);

    const resumeText = await extractTextFromPdf(req.file.path);

    console.log("Resume parsed:", {
      userId,
      resumePath: req.file.path,
      resumeTextLength: resumeText.length,
    });

    const skills = extractSkills(resumeText);

    console.log("Skills extracted:", {
      userId,
      skills,
    });

    await ResumeData.create({
      userId,
      resumePath: req.file.path,
      resumeText,
      skills,
      uploadedAt: new Date(),
    });

    console.log("MongoDB saved:", {
      userId,
      resumePath: req.file.path,
    });

    res.json({
      success: true,
      skills,
      resumeTextLength: resumeText.length,
    });
  } catch (err) {
    console.error("Resume upload failed:", err);

    const statusCode =
      err?.statusCode ||
      (err?.message === "Invalid PDF file" || err?.message === "Missing resume file"
        ? 400
        : 500);

    res.status(statusCode).json({
      success: false,
      message: err?.message || "Resume upload failed",
    });
  }
};