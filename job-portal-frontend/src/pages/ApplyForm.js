import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./ApplyForm.css";
export default function ApplyForm() {
  const { jobId } = useParams();
  const userId = localStorage.getItem("userId");

  const [resumeFile, setResumeFile] = useState(null);
  const [status, setStatus] = useState("");
  const handleSubmit = async (e) => {
  e.preventDefault();
 if (!resumeFile) {
      setStatus("⚠️ Please select a PDF file before submitting.");
      return;
    }
else{
    try {
      const data = new FormData();
      data.append("resume", resumeFile); // file
      data.append("userId", userId);     // text
      data.append("jobId", jobId);       // text

      setStatus("⏳ Uploading...");

      const res = await fetch("http://localhost:5000/api/apply", {
        method: "POST",
        body: data,
      });

      if (!res.ok) throw new Error("Upload failed");
      const result = await res.json();

      setStatus(`✅ ${result.message}`);
    } catch (err) {
      console.error(err);
      setStatus("❌ Something went wrong. Please try again.");
    }}
  };
useEffect(() => {
    if (status) {
      const timer = setTimeout(() => setStatus(""), 4000);
      return () => clearTimeout(timer); // cleanup on unmount or status change
    }
  }, [status]);
return (
    <div className="ApplyForm-page">
      <h2 className="upload_resume">Upload Resume</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setResumeFile(e.target.files[0])}
          className="Choose_file"
        />
        <button type="submit" className="submit_application">
          Submit Application
        </button>
      </form>

      {status && <p className="status-msg">{status}</p>}
    </div>
  );
}
