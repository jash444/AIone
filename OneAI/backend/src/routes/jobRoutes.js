import express from "express";
import { testJobs } from "../controllers/jobController.js";

const router = express.Router();

router.get("/test", testJobs);

export default router;