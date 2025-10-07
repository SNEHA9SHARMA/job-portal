import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);
  const token = localStorage.getItem("token");
  const role = token ? JSON.parse(atob(token.split('.')[1])).role : null;
  const username = token ? JSON.parse(atob(token.split('.')[1])).name : null;

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar">
      {/* LEFT SECTION (Profile) */}
      <div className="nav-left">
        {token && (
          <div className="greeting">
            <img className="profile" src="/images/profile-icon.jpg" alt="profile"/>
            <span className="naming">{username}</span>
          </div>
        )}
      </div>

      {/* CENTER SECTION (Links) */}
      <div className="nav-center">
        <Link to="/" className="link">Home</Link>
        <Link to="/about" className="link">About</Link>

        {/* Candidate Apply link */}
        {token && role === "candidate" && (
          <Link to="/application" className="link">Apply</Link>
        )}

        {/* Recruiter Dashboard */}
        {token && role === "recruiter" && (
          <Link
            to={`/recruiter/${JSON.parse(atob(token.split('.')[1])).recruiterId}/dashboard`}
            className="link"
          >
            Dashboard
          </Link>
        )}
      </div>

      {/* RIGHT SECTION (Login/Logout) */}
      <div className="nav-right">
        {!token ? (
          <div
            className="login-btn"
            onClick={() => setShowLoginDropdown(!showLoginDropdown)}
          >
            Login
            {showLoginDropdown && (
              <div className="dropdown">
                <div
                  className="dropdown-item"
                  onClick={() => {
                    setShowLoginDropdown(false);
                    navigate("/login?role=candidate");
                  }}
                >
                  Candidate
                </div>
                <div
                  className="dropdown-item"
                  onClick={() => {
                    setShowLoginDropdown(false);
                    navigate("/login?role=recruiter");
                  }}
                >
                  Recruiter
                </div>
              </div>
            )}
          </div>
        ) : (
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

 