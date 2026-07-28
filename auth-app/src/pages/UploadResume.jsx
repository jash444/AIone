import { useState } from "react";
import axios from "axios";

export default function UploadResume() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);
    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please log in again before uploading a resume.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      // DIRECT API CALL (no api.js file)
      const res = await axios.post(
        "http://localhost:5000/api/resume/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(
        `Uploaded successfully. Skills: ${res.data.skills?.join(", ") || "None"}`
      );
    } catch (err) {
      console.error(err);
      setMessage(
        err.response?.data?.message || "Upload failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-2xl font-bold text-center text-gray-800">
          Upload Your Resume
        </h1>

        <p className="text-center text-gray-500 mt-2">
          AI will analyze and match jobs for you
        </p>

        {/* File Input */}
        <div className="mt-6 border-2 border-dashed border-blue-400 rounded-xl p-6 text-center">
          <input
            type="file"
            className="hidden"
            id="resumeUpload"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <label
            htmlFor="resumeUpload"
            className="cursor-pointer text-blue-600 font-medium"
          >
            Click to select resume
          </label>

          <p className="text-sm text-gray-400 mt-2">
            PDF / DOCX supported
          </p>

          {file && (
            <p className="mt-3 text-green-600">
              Selected: {file.name}
            </p>
          )}
        </div>

        {/* Button */}
        <button
          onClick={handleUpload}
          disabled={loading}
          className={`mt-6 w-full py-3 rounded-xl text-white font-semibold ${
            loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Uploading..." : "Upload Resume"}
        </button>

        {/* Message */}
        {message && (
          <p className="mt-4 text-center text-green-600 font-medium">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}