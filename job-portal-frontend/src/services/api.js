const API_BASE = "http://localhost:5000/api";

// 🔑 Helper to include JWT token if available
function getAuthHeaders() {
  const token = localStorage.getItem("token"); // stored during login
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// ================== AUTH ==================
export async function login(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

export async function register(userData) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return res.json();
}

// ================== JOBS ==================
export async function getJobs() {
  const res = await fetch(`${API_BASE}/jobs`, {
    headers: { ...getAuthHeaders() },
  });
  return res.json();
}

export async function applyJob(jobId, formData) {
  const res = await fetch(`${API_BASE}/applications/apply`, {
    method: "POST",
    headers: { ...getAuthHeaders() },
    body: formData, // formData for resume upload
  });
  return res.json();
}

// ================== RECRUITER ==================
export async function getRecruiterDashboard(recruiterId) {
  const res = await fetch(`${API_BASE}/recruiter/${recruiterId}/dashboard`, {
    headers: { ...getAuthHeaders() },
  });
  return res.json();
}
