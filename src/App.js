import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [studentDetails, setStudentDetails] = useState({ name: "", course: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === "" || course.trim() === "") return;
    setStudentDetails({ name: name.trim(), course: course.trim() });
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setCourse("");
    setSubmitted(false);
    setStudentDetails({ name: "", course: "" });
  };

  return (
    <div className="page">

      {/* ── TOP SECTION ── */}
      <div className="top-section">
        <h1 className="main-title">Student Registration</h1>
        <hr className="divider" />

        <div className="form-area">
          <h2 className="form-title">Registration Form</h2>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="reg-form">
              <input
                type="text"
                className="input-field"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="text"
                className="input-field"
                placeholder="Enter Course"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                required
              />
              <button type="submit" className="submit-btn">Submit</button>
            </form>
          ) : (
            <div className="reg-form">
              <p className="success-msg">✓ Registration submitted!</p>
              <button onClick={handleReset} className="submit-btn reset-btn">
                Register Another
              </button>
            </div>
          )}

          <div className="student-details">
            <h3 className="details-title">Student Details</h3>
            <p className="detail-line">
              <span className="bullet">·</span>
              <span className="detail-label">Name:</span>
              <span className="detail-value">{studentDetails.name}</span>
            </p>
            <p className="detail-line">
              <span className="bullet">·</span>
              <span className="detail-label">Course:</span>
              <span className="detail-value">{studentDetails.course}</span>
            </p>
          </div>
        </div>

        <hr className="divider" />
      </div>

      {/* ── BOTTOM SECTION ── */}
      <div className="bottom-section">
        <p className="spa-label">React SPA Project</p>
      </div>

    </div>
  );
}
