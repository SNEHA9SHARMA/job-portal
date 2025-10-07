import React from "react";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Nav from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import JobApplication from "./pages/Jobs";
import ApplyForm from "./pages/ApplyForm";
import RecruiterDashboard from "./pages/RecruiterDashboard.js";
import Title from "./pages/Title.js";
import About from "./pages/About.js";
import "./App.css";

function App() {
  return (
    <Router>
       <div className="App">
      <Nav/>
      <Title/>
      <Routes>
        <Route path="*" element={<Home />}/>
        <Route path="/about" element={<About />}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/register" element={<Register />}/>
        <Route path="/application" element={<JobApplication />}/>
        <Route path="/apply/:jobId" element={<ApplyForm />} />
        <Route path="/recruiter/:userId/dashboard" element={<RecruiterDashboard />} />
      </Routes>
      
      
      
    </div>
    </Router>
   
  );
}

export default App;
