import React, { useState, useEffect } from "react";
import "./Careers.css";

const Careers = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicationForm, setApplicationForm] = useState({
    name: "",
    email: "",
    phone: "",
    cover_letter: "",
    experience_years: 0,
    current_company: "",
    expected_salary: "",
    resume: null,
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/jobs/");
      if (response.ok) {
        const data = await response.json();
        setJobs(data);
      }
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleJobClick = (job) => {
    setSelectedJob(job);
    setShowApplicationForm(true);
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setApplicationForm((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setApplicationForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmitApplication = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("job", selectedJob.id);
    formData.append("name", applicationForm.name);
    formData.append("email", applicationForm.email);
    formData.append("phone", applicationForm.phone);
    formData.append("cover_letter", applicationForm.cover_letter);
    formData.append("experience_years", applicationForm.experience_years);
    formData.append("current_company", applicationForm.current_company);
    formData.append("expected_salary", applicationForm.expected_salary);

    if (applicationForm.resume) {
      formData.append("resume", applicationForm.resume);
    }

    try {
      const response = await fetch(
        "http://localhost:8000/api/job-applications/",
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        alert("Application submitted successfully!");
        setShowApplicationForm(false);
        setSelectedJob(null);
        setApplicationForm({
          name: "",
          email: "",
          phone: "",
          cover_letter: "",
          experience_years: 0,
          current_company: "",
          expected_salary: "",
          resume: null,
        });
      } else {
        alert("Error submitting application. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting application:", error);
      alert("Error submitting application. Please try again.");
    }
  };

  const closeApplicationForm = () => {
    setShowApplicationForm(false);
    setSelectedJob(null);
  };

  if (loading) {
    return (
      <div className="careers-container">
        <div className="loading">Loading jobs...</div>
      </div>
    );
  }

  return (
    <div className="careers-container">
      <div className="careers-hero">
        <div className="hero-content">
          <h1>Join Our Team</h1>
          <p>
            Be part of our mission to create a sustainable future through
            innovative waste management solutions.
          </p>
        </div>
      </div>

      <div className="careers-content">
        <div className="container">
          <h2>Open Positions</h2>

          {jobs.length === 0 ? (
            <div className="no-jobs">
              <p>No open positions at the moment. Check back later!</p>
            </div>
          ) : (
            <div className="jobs-grid">
              {jobs.map((job) => (
                <div key={job.id} className="job-card">
                  <div className="job-header">
                    <h3>{job.title}</h3>
                    <span className="job-type">{job.job_type}</span>
                  </div>

                  <div className="job-details">
                    <div className="job-info">
                      <span className="location">📍 {job.location}</span>
                      <span className="department">🏢 {job.department}</span>
                    </div>

                    {job.salary_range && (
                      <div className="salary">💰 {job.salary_range}</div>
                    )}
                  </div>

                  <div className="job-description">
                    <p>{job.description.substring(0, 150)}...</p>
                  </div>

                  <div className="job-requirements">
                    <h4>Requirements:</h4>
                    <p>{job.requirements.substring(0, 100)}...</p>
                  </div>

                  <button
                    className="apply-btn"
                    onClick={() => handleJobClick(job)}
                  >
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showApplicationForm && selectedJob && (
        <div className="application-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Apply for {selectedJob.title}</h2>
              <button className="close-btn" onClick={closeApplicationForm}>
                ×
              </button>
            </div>

            <form
              onSubmit={handleSubmitApplication}
              className="application-form"
            >
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={applicationForm.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={applicationForm.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={applicationForm.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="experience_years">Years of Experience</label>
                <input
                  type="number"
                  id="experience_years"
                  name="experience_years"
                  value={applicationForm.experience_years}
                  onChange={handleInputChange}
                  min="0"
                />
              </div>

              <div className="form-group">
                <label htmlFor="current_company">Current Company</label>
                <input
                  type="text"
                  id="current_company"
                  name="current_company"
                  value={applicationForm.current_company}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="expected_salary">Expected Salary</label>
                <input
                  type="text"
                  id="expected_salary"
                  name="expected_salary"
                  value={applicationForm.expected_salary}
                  onChange={handleInputChange}
                  placeholder="e.g., 5-8 LPA"
                />
              </div>

              <div className="form-group">
                <label htmlFor="resume">Resume (PDF/DOC)</label>
                <input
                  type="file"
                  id="resume"
                  name="resume"
                  onChange={handleInputChange}
                  accept=".pdf,.doc,.docx"
                />
              </div>

              <div className="form-group">
                <label htmlFor="cover_letter">Cover Letter</label>
                <textarea
                  id="cover_letter"
                  name="cover_letter"
                  value={applicationForm.cover_letter}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Tell us why you're interested in this position..."
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  onClick={closeApplicationForm}
                  className="cancel-btn"
                >
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Careers;
