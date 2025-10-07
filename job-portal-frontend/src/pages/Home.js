import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  // Read token from localStorage
  const token = localStorage.getItem("token");
  let role = null;

  if (token) {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      role = payload.role;
    } catch (err) {
      console.error("Error decoding token:", err);
    }
  }

  const handleGetStarted = () => {
    if (token && role) {
      // ✅ Already logged in
      if (role === "candidate") {
        navigate("/application");
      } else if (role === "recruiter") {
        const recruiterId = localStorage.getItem("recruiterId");
        navigate(`/recruiter/${recruiterId}/dashboard`);
      }
    } else {
      // ✅ Not logged in → go to login dropdown
      navigate("/login?role=candidate");
    }
  };

  return (
    <div className="Home_page">
      {/* Hero / Welcome Section */}
      <section className="Hero">
        <h1>Welcome to MarineJobs</h1>
        <p>Your gateway to a successful maritime career.</p>
        <button className="cta-btn" onClick={handleGetStarted}>
          Get Started
        </button>
      </section>

      {/* Company Logos */}
      <section className="Companylogos">
        <h2>Our Hiring Partners</h2>
        <div className="logos">
          <a href="https://kavmaships.com/">
            <img src="images/kavma_company_logo.png" alt="Kavma" />
          </a>
          <a href="https://mtmaritime.com/">
            <img src="images/mtm_company_logo.png" alt="MTM" />
          </a>
          <a href="https://www.angloeastern.com/">
            <img src="images/anglo_company_logo.png" alt="Anglo Eastern" />
          </a>
          <a href="https://www.vrmaritime.net/">
            <img src="images/vr_company_logo.jpeg" alt="VR Maritime" />
          </a>
        </div>
      </section>

      {/* Social Links */}
      <section className="Social">
        <h2>Follow Us</h2>
        <div className="social-icons">
          <a href="#"><img src="images/googleplay.png" alt="Google Play" /></a>
          <a href="https://www.linkedin.com/in/sneha-sharma-b63220257/">
            <img src="images/Linkedin.gif" alt="LinkedIn" />
          </a>
          <a href="https://www.instagram.com/renu_oninsta">
            <img src="images/instagram.png" alt="Instagram" />
          </a>
          <a href="https://www.facebook.com/share/17G6sSm6bE/">
            <img src="images/facebook.png" alt="Facebook" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="footer">
        <div className="footer-top">
          <h2>Connect with Us</h2>
          <p>Email: support@marinejobs.com</p>
          <p>Phone: +91-9876543210</p>
        </div>

        <div className="footer-links">
          <a href="#footer">Privacy Policy</a> |{" "}
          <a href="#footer">Terms of Service</a>
        </div>

        <div className="footer-bottom">
          <p>© 2025 MarineJobs. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
