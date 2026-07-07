const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

const demoJobs = [
  {
    id: 1,
    title: "Java Developer",
    company: "Tech Solutions",
    type: "Contract",
    recruiter: "Priya Sharma",
    email: "priya.hr@example.com",
    posted: "Last 24 hours",
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "JP IT Staffing",
    type: "Full Time",
    recruiter: "Shalini Ujjaini",
    email: "shalini.hr@example.com",
    posted: "Last 24 hours",
  },
  {
    id: 3,
    title: "React Developer",
    company: "Digital Careers",
    type: "Contract",
    recruiter: "Rahul Verma",
    email: "rahul.hr@example.com",
    posted: "Last 24 hours",
  },
];

app.get("/", (req, res) => {
  res.send("LinkedIn Job Email Automation Backend Running");
});

app.post("/login-linkedin", (req, res) => {
  res.json({
    success: true,
    message: "Demo LinkedIn login successful",
  });
});

app.get("/jobs", (req, res) => {
  const { keyword, type } = req.query;

  const filteredJobs = demoJobs.filter((job) => {
    const matchesKeyword = job.title
      .toLowerCase()
      .includes((keyword || "").toLowerCase());

    const matchesType = job.type
      .toLowerCase()
      .includes((type || "").toLowerCase());

    return matchesKeyword && matchesType;
  });

  res.json(filteredJobs);
});

app.post("/upload-resume", upload.single("resume"), (req, res) => {
  res.json({
    success: true,
    message: "Resume uploaded successfully",
    fileName: req.file.originalname,
  });
});

app.post("/generate-email", (req, res) => {
  const { job } = req.body;

  const email = {
    to: job.email,
    subject: `Application for ${job.title}`,
    body: `Dear ${job.recruiter},

I hope you are doing well.

I would like to apply for the ${job.title} position at ${job.company}.

My skills include HTML, CSS, JavaScript, React JS, Node.js, Express.js and basic API integration.

I have attached my resume for your consideration.

Thank you for your time.

Regards,
Navya Eruventy`,
  };

  res.json(email);
});

app.post("/send-email-demo", (req, res) => {
  res.json({
    success: true,
    message: "Demo email sent successfully",
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});