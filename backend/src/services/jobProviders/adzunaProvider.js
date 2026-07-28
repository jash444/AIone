import axios from "axios";

export const fetchAdzunaJobs = async (skills) => {
  const query = skills.join(" ");

  const response = await axios.get(
    "https://api.adzuna.com/v1/api/jobs/in/search/1",
    {
      params: {
        app_id: process.env.ADZUNA_APP_ID,
        app_key: process.env.ADZUNA_APP_KEY,
        what: query,
        results_per_page: 20,
      },
    }
  );

  return response.data.results;
};