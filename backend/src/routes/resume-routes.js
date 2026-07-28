import express from "express";
import fs from "fs";
import path from "path";
import multer from "multer";

import authMiddleware from "../middleware/auth-middleware.js";
import { uploadResume } from "../controllers/resume-controller.js";

const router = express.Router();

const uploadsDir = path.resolve("uploads");

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// store files locally
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post("/upload", authMiddleware, upload.single("resume"), uploadResume);

export default router;