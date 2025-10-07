import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About Our Job Portal</h1>
        <p>
          Connecting talent with opportunities.  
          Our platform helps job seekers find the right career and recruiters 
          discover top talent efficiently.
        </p>
      </div>

      <div className="about-sections">
        <div className="about-card">
          <h2>🎯 Our Mission</h2>
          <p>
            To bridge the gap between job seekers and recruiters 
            by creating a smart, transparent, and efficient hiring ecosystem.
          </p>
        </div>

        <div className="about-card">
          <h2>🤝 What We Offer</h2>
          <ul>
            <li>🔎 Easy job search with advanced filters</li>
            <li>📑 Resume uploads & application tracking</li>
            <li>📬 Recruiter dashboards for candidate management</li>
            <li>🔐 Secure login & OTP-based authentication</li>
          </ul>
        </div>

        <div className="about-card">
          <h2>🚀 Why Choose Us?</h2>
          <p>
            Unlike traditional portals, we focus on simplicity, 
            speed, and security—making the recruitment journey smoother 
            for both employers and job seekers.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
