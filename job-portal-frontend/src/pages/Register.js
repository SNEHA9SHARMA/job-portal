import {useState} from "react";
import {Link} from "react-router-dom";
import "./Register.css"
function Register(){
    const [formData, setFormData]=useState({name:"",email:"",password:"",companyName:"",role:"candidate"});
    const [message, setMessage]=useState("");
    const [company, setCompany] = useState({ name: ""});
    const handleChange=(e)=>{
      setFormData({...formData,[e.target.name]: e.target.value});
    };
    const handleCompanyChange = (e) => {
    const { name, value } = e.target;
    setCompany((prev) => ({ ...prev, [name]: value }));
  };
    const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    // Build the payload
    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role, // "candidate" or "recruiter"
      companyName: formData.role === "recruiter" ? formData.companyName : null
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

    setMessage(data.message); // show "Registered successfully!" or any server message
    console.log("User registered:", data.user);
  } catch (err) {
    console.error("❌ Registration error:", err);
    setMessage("Server error. Try again later.");
  }
};
    return(
        <div className="page-register">
          <h1>Register</h1>
          <form onSubmit={handleSubmit}>
            <input name="name" type="text" placeholder="Full Name" onChange={handleChange} required/> <br/>
            <input name="email" type="email" placeholder="Email" onChange={handleChange} required/><br/>
            <input name="password" type="password" placeholder="Password" onChange={handleChange} required/> <br/>
            <select name="role" value={formData.role} onChange={handleChange}>
              <option value="candidate">Candidate</option>
              <option value="recruiter">Recruiter</option>
            </select><br/>
             {formData.role === "recruiter" && (
        <div className="mt-2">
          <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            value={formData.companyName}
            onChange={handleChange}
            className="border p-2 mb-2 w-full"
          /><br/><br/>
        </div>)}
            <button type="submit">Register</button>

            <p>Already have an account <Link to="/login" className="link-login">Login</Link> </p>
            
          </form>
          {message &&<p>{message}</p>}
        </div>
    );
}
export default Register;