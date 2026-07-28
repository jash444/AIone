import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth-routes.js";
import resumeRoutes from "./routes/resume-routes.js";
import jobRoutes from "./routes/job-routes.js";


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health Check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API is running",
  });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/jobs", jobRoutes);


export default app;