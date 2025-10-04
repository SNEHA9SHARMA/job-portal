import React from "react";
import {Link} from "react-router-dom";
import "../index.css"
function Navbar(){
    return(
        <div className="navbar">
            
            <div className="links">
                <Link to="/" className="link">Home</Link>
                <Link to="/login" className="link">Login</Link>
                <Link to="/register" className="link">Register</Link>
                <Link to="/application" className="link">Apply for Jobs</Link>
            </div>
        </div>
    );
}
 
export default Navbar;