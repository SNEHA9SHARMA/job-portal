
// ✅ Serve static files from uploads folder
const path=require("path");
const express=require("express");
const{Pool} =require("pg");
const cors= require("cors");
const bodyParser=require("body-parser");
const bcrypt=require("bcrypt");
const multer = require("multer"); 
const app=express();
const PORT=5000;
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(cors());
app.use(bodyParser.json());
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "uploads/resumes")); // folder must exist
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});
const authRoutes = require("./routes/authRoutes");
const recruiterRoutes=require("./routes/recruiterRoutes");


// ✅ Use routes
app.use("/api/auth", authRoutes);          // login & register
app.use("/api/recruiter",recruiterRoutes);
app.get("/favicon.ico", (req, res) => res.status(204));
const pool= new Pool({
    user:"postgres",
    host:"localhost",
    database:"job_portal",
    password:"Aks27han!",
    port: 5432,
})
// ====================JOBS=============================================
app.get("/", (req, res) => {
  res.send("🚀 Backend API is running...");
});
app.get("/api/jobs",async(req,res)=>{
    try{
        const result=await pool.query(`SELECT j.job_id, j.title,
        j.description,
        j.location,
        j.employment_type,
        j.salary_range,
        j.experience_level,
        j.skills_required,
        j.posted_at,
        j.deadline,
        r.recruiter_id,
        r.company_name
      FROM jobs j
      LEFT JOIN recruiters r ON j.recruiter_id = r.recruiter_id`);
        res.json(result.rows);
    }catch(err){
        console.error(err.message);
        res.status(500).send({error:"err.message"});
    }

})
//======================AUTH====================================
app.post("/api/register", async (req, res) => {
  const { name, email, password,  companyName,role } = req.body;

  try {
    // 1️⃣ Check if user already exists
    const existingUser = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: "Account already exists. Please login." });
    }

    // 2️⃣ Hash the password
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    let recruiterId = null;

    // 3️⃣ If role is recruiter, check/add company
    if (role === "recruiter") {
  if (!companyName) {
    return res.status(400).json({ message: "Company name is required for recruiters" });
  }

  // Check if company exists
  const company = await pool.query(
    "SELECT recruiter_id FROM recruiters WHERE company_name = $1",
    [companyName]
  );

  if (company.rows.length > 0) {
    recruiterId = company.rows[0].recruiter_id;
  } else {
    // Insert new company
    const newCompany = await pool.query(
      "INSERT INTO recruiters (company_name) VALUES ($1) RETURNING recruiter_id",
      [companyName]
    );
    recruiterId = newCompany.rows[0].recruiter_id;
  }
}

    // 4️⃣ Insert user into users table
    const newUser = await pool.query(
      `INSERT INTO users (name, email, password_hash, role, recruiter_id)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING user_id, name, email, role, recruiter_id, created_at`,
      [name, email, password_hash, role, recruiterId]
    );

    res.status(201).json({
      message: "Registered successfully!",
      user: newUser.rows[0],
    });

  } catch (err) {
    console.error("❌ Registration error:", err.message);
    res.status(500).json({ message: "Server error. Try again later." });
  }
});


const upload = multer({ storage: storage });

// ✅ Endpoint to apply for job with resume
app.post("/api/apply", upload.single("resume"), async (req, res) => {
  try {
    const { userId, jobId } = req.body;
    const resumePath = req.file ? req.file.path : null;

    if (!userId || !jobId || !resumePath) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const result = await pool.query(
      `INSERT INTO applications (user_id, job_id, applied_at, resume_url)
       VALUES ($1, $2, NOW(), $3) RETURNING *`,
      [parseInt(userId), parseInt(jobId), resumePath]
    );

    res.json({ message: "✅ Application submitted!", application: result.rows[0] });
  } catch (err) {
    console.error("❌ Error inserting application:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Serve uploaded files statically
app.use("/uploads/resumes", express.static(path.join(__dirname)));
app.get("/:filename", (req, res) => {
  const filePath = path.join(__dirname, req.params.filename);
  res.download(filePath); // forces download
});

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost: ${PORT}`);
});