import { useState } from "react";
import "./App.css";

const API_URL = "https://linkedin-job-automation-backend-zze0.onrender.com";

function App() {
  const [keyword, setKeyword] = useState("Java Developer");
  const [jobType, setJobType] = useState("Contract");
  const [jobs, setJobs] = useState([]);
  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState("");
  const [linkedinConnected, setLinkedinConnected] = useState(false);

  const connectLinkedIn = async () => {
    const response = await fetch(`${API_URL}/login-linkedin`, {
      method: "POST",
    });

    const data = await response.json();

    if (data.success) {
      setLinkedinConnected(true);
      setMessage(data.message);
    }
  };

  const searchJobs = async () => {
    if (!linkedinConnected) {
      setMessage("Please connect LinkedIn first.");
      return;
    }

    const response = await fetch(
      `${API_URL}/jobs?keyword=${keyword}&type=${jobType}`
    );

    const data = await response.json();
    setJobs(data);
  };

  const uploadResume = async (file) => {
    if (!file) return;

    setResume(file);

    const formData = new FormData();
    formData.append("resume", file);

    const response = await fetch(`${API_URL}/upload-resume`, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setMessage(data.message);
  };

  const openGmail = async (job) => {
    const response = await fetch(`${API_URL}/generate-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ job }),
    });

    const email = await response.json();

    const gmailUrl =
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${email.to}` +
      `&su=${encodeURIComponent(email.subject)}` +
      `&body=${encodeURIComponent(email.body)}`;

    window.open(gmailUrl, "_blank");
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo">JobMail Automator</div>
        <div className="nav-text">Full Stack Internship Assignment</div>
      </nav>

      <main className="container">
        <section className="hero">
          <h1>LinkedIn Job Email Automation Demo</h1>
          <p className="subtitle">
            Full-stack demo using React and Express to connect LinkedIn demo,
            search recent jobs, upload resume, generate email, and open Gmail
            compose.
          </p>
        </section>

        <section className="card">
          <h2>Step 1: Connect LinkedIn</h2>

          <button className="search-button" onClick={connectLinkedIn}>
            Connect LinkedIn Demo
          </button>

          {linkedinConnected && (
            <p className="resume-name">LinkedIn Connected Successfully ✅</p>
          )}
        </section>

        <section className="card">
          <h2>Step 2: Search Job Posts</h2>

          <label>Job Keyword</label>
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Example: Java Developer"
          />

          <label>Job Type</label>
          <input
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            placeholder="Example: Contract"
          />

          <label>Upload Resume</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => uploadResume(e.target.files[0])}
          />

          {resume && (
            <p className="resume-name">
              Selected Resume: <b>{resume.name}</b>
            </p>
          )}

          {message && <p className="resume-name">{message}</p>}

          <button className="search-button" onClick={searchJobs}>
            Search Jobs
          </button>
        </section>

        <h2 className="results-title">Recent Job Results</h2>

        {jobs.length === 0 ? (
          <p className="no-results">
            Connect LinkedIn demo and click Search Jobs to view matching jobs.
          </p>
        ) : (
          jobs.map((job) => (
            <section className="job-card" key={job.id}>
              <h3>{job.title}</h3>
              <p>
                <b>Company:</b> {job.company}
              </p>
              <p>
                <b>Type:</b> {job.type}
              </p>
              <p>
                <b>Posted:</b> {job.posted}
              </p>
              <p>
                <b>Recruiter:</b> {job.recruiter}
              </p>
              <p>
                <b>Email:</b> {job.email}
              </p>

              <div className="email-preview">
                <h4>Email Preview</h4>
                <p>Dear {job.recruiter},</p>
                <p>
                  I would like to apply for the {job.title} position at{" "}
                  {job.company}. My skills include HTML, CSS, JavaScript, React
                  JS, Node.js, Express.js and API integration.
                </p>
                <p>
                  Note: Please attach the uploaded resume in Gmail before
                  sending.
                </p>
                <p>Regards, Navya Eruventy</p>
              </div>

              <button onClick={() => openGmail(job)}>
                Compose Email in Gmail
              </button>
            </section>
          ))
        )}

        <section className="note">
          <h2>Project Summary</h2>
          <ul>
            <li>Demo LinkedIn login workflow</li>
            <li>React frontend connected with Express backend</li>
            <li>Job search using backend API</li>
            <li>Resume upload using Multer</li>
            <li>Email generation using backend API</li>
            <li>Gmail compose integration</li>
          </ul>
        </section>
      </main>

      <footer className="footer">
        Developed by Navya Eruventy | Full Stack Internship Assignment
      </footer>
    </>
  );
}

export default App;