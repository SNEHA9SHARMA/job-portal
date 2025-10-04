import React,{useState} from "react";
import { useNavigate } from "react-router-dom"; // import navigate
import "./Login.css"


function Login(){
    const [email,setEmail]=useState("");
    const[password, setPassword] =useState("");
    const [message,setMessage] = useState("");
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json(); // read body once
    
    if (!res.ok) {
      setMessage(data.message);
      return;
    }

    console.log("Login successful:", data);
    setMessage(data.message);
    // Save user info to localStorage
    localStorage.setItem("userId", data.userId); // note: data.userId
    localStorage.setItem("username", data.username);
    localStorage.setItem("role", data.role);
     if (data.role === "recruiter") {
        localStorage.setItem("recruiterId",data.recruiterId);
        navigate(`/recruiter/${data.recruiterId}/dashboard`); // redirect to recruiter dashboard
      }else {
        navigate("/"); // default home
      }
    // redirect or update state
    // navigate("/dashboard");

  } catch (err) {
    console.error("Error during login:", err);
    alert("Error during login. Check console for details.");
    
  }
};

    return(
        <div className="page" style={{maxwidth:"400px",margin:"auto",padding:"20px"}}>
          <h1>Login</h1>
          <form onSubmit={handleSubmit}>
            <input type="email" placeholder="Email" value={email} onChange={(e)=> setEmail(e.target.value)} 
            required
             style={{display:"block",margin: "10px 0",padding: "8px",width:"200px"}}/><br/>

            
            <input type="password" placeholder="Enter Password" value={password} onChange={(e)=> setPassword(e.target.value)} 
            required style={{display:"block",margin: "10px 0",padding: "8px",width:"200px"}}/> <br/>

            <button className="Login_button" type="submit" style={{display:"block",padding:"8px",marginTop:"10px",width:"90px",height:"40px",fontFamily:"cursive"}}>Login</button>
          </form>
          {message && <p style={{marginTop:"15px"}}>{message}</p>}
        </div>
    );
}

export default Login;