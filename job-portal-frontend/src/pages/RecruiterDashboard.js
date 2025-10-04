import { useEffect, useState } from "react";
import "./RecruiterDashboard.css";

export default function RecruiterDashboard() {
  const [dashboard, setDashboard] = useState({ recruiter: {}, jobs: [] });
  const [expandedJobs, setExpandedJobs] = useState({});

  const recruiterId = localStorage.getItem("recruiterId");

  useEffect(() => {
    fetch(`http://localhost:5000/api/recruiter/${recruiterId}/dashboard`)
      .then((res) => res.json())
      .then((data) => setDashboard(data))
      .catch((err) => console.error("Error fetching dashboard:", err));
  }, [recruiterId]);

  const toggleApplicants = (jobId) => {
    setExpandedJobs((prev) => ({ ...prev, [jobId]: !prev[jobId] }));
  };

  return (
    <div className="max-w-5x1">
      <h1 className="text-2xl font-bold mb-4">Recruiter Dashboard</h1>
      <h2 className="text-xl mb-2">{dashboard.recruiter.company_name}</h2>
      <h3 className="text-lg mb-4">Jobs Posted:</h3>

      {dashboard.jobs.map((job) => (
        <div key={job.job_id} className="jobs">
          <div className="jobBox">
            <div className="jobDesc">
              <h4 className="font-semibold">
                {job.title} ({job.employment_type})
              </h4>
              <p>{job.description}</p>
              <p>
                Location: {job.location} | Salary: {job.salary_range}
              </p>
            

            <button
              onClick={() => toggleApplicants(job.job_id)}
              className="px-2 py-1 bg-blue-500 text-white rounded"
            >
              {expandedJobs[job.job_id] ? "Hide Applicants" : "Show Applicants"}
            </button></div>

            {expandedJobs[job.job_id] && (
  <div className="applicants mt-3">
    {job.applicants && job.applicants.length > 0 ? (
      <table className="table-auto border-collapse border border-gray-400 w-full text-left">
        <thead className="bg-blue-200">
          <tr>
            <th className="border border-gray-400 px-2 py-1">Name</th>
            <th className="border border-gray-400 px-2 py-1">Email</th>
            <th className="border border-gray-400 px-2 py-1">Status</th>
            <th className="border border-gray-400 px-2 py-1">Resume</th>
          </tr>
        </thead>
        <tbody>
          {job.applicants.map((app) => (
            <tr key={app.application_id}>
              <td className="border border-gray-300 px-2 py-1">{app.name}</td>
              <td className="border border-gray-300 px-2 py-1">{app.email}</td>
              <td className="border border-gray-300 px-2 py-1">{app.status}</td>
              <td className="border border-gray-300 px-2 py-1">
                {app.resume_url ? (
                  <a
                    href={`http://localhost:5000/${app.resume_url}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 underline"
                  >
                    Download
                  </a>
                ) : (
                  "No Resume"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    ) : (
      <p>No applicants yet.</p>
    )}
  </div>
)}
            
          </div>
        </div>
      ))}
    </div>
  );
}
