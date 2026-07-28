import express from "express";
import { testJobs } from "../controllers/job-controller.js";

const router = express.Router();

router.get("/test", testJobs);

export default router;