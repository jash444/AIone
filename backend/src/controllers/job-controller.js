import { fetchAdzunaJobs } from "../services/job-providers/adzuna-provider.js";

export const testJobs = async (req, res) => {
  try {
    const jobs = await fetchAdzunaJobs([
      "react",
      "nodejs",
      "mongodb",
    ]);

    res.json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};