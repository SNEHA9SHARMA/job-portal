import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Login.css"
function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const roleFromNavbar = queryParams.get("role"); // must come from Navbar

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log("➡️ Submitting login with:", { email, password, roleFromNavbar });

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          role: roleFromNavbar, // 🔒 only from navbar
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data.message);
        return;
      }

      setMessage(data.message);
      setStep(2); // proceed to OTP
    } catch (err) {
      console.error("Login error:", err);
      setMessage("Server error. Try again later.");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data.message);
        return;
      }

      localStorage.setItem("token", data.token);
      const payload = JSON.parse(atob(data.token.split(".")[1]));
      localStorage.setItem("role", payload.role);
      localStorage.setItem("userId", payload.userId);
      if (payload.recruiterId) localStorage.setItem("recruiterId", payload.recruiterId);

      navigate(payload.role === "recruiter" ? `/recruiter/${payload.recruiterId}/dashboard` : "/");
    } catch (err) {
      console.error("OTP verification error:", err);
      setMessage("Server error. Try again later.");
    }
  };

  return (
    <div className="page" style={{ maxWidth: "800px", margin: "auto", padding: "20px" }}>
      <div className="Login-box">
      <h2>Login <br/>as <br/>{roleFromNavbar}</h2>

      {step === 1 && (
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Hidden role so it's always sent */}
          <input type="hidden" value={roleFromNavbar} />

          <button type="submit">Login</button>
         <p>
  Not yet registered?{" "} <br/>
  <a href={`/register?role=${roleFromNavbar}`}>
    Register here as {roleFromNavbar}
  </a>
</p>

      
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleVerifyOtp}>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
          <button type="submit">Verify OTP</button>
        </form>
      )}

      {message && <p>{message}</p>}
    </div></div>
  );
}

export default Login;
