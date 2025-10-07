import { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Register.css";

function Register() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialRole = queryParams.get("role") || "candidate"; // default candidate

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    companyName: "",
    role: initialRole,
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        companyName: formData.role === "recruiter" ? formData.companyName : null,
      };

      const res = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data.message || "Registration failed");
        return;
      }

      setMessage(data.message);
      console.log("✅ User registered:", data.user);
    } catch (err) {
      console.error("❌ Registration error:", err);
      setMessage("Server error. Try again later.");
    }
  };

  return (
    <div className="page-register">
      <div className="Login-box">
        <h1>{formData.role === "recruiter" ? "Recruiter" : "Candidate"} <br/> Register</h1>
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />{" "}
          <br />
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <br />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />{" "}
          <br />

          {/* No dropdown anymore, role is fixed */}
          <input type="hidden" name="role" value={formData.role} />

          {formData.role === "recruiter" && (
            <div className="mt-2">
              <input
                type="text"
                name="companyName"
                placeholder="Company Name"
                value={formData.companyName}
                onChange={handleChange}
              />
              <br />
              <br />
            </div>
          )}

          <button type="submit">Register</button>
        </form>
        {message && <p>{message}</p>}
      </div>
    </div>
  );
}

export default Register;
