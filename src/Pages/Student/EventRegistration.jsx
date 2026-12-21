
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";
import "../../Assets/Css/StudentCss/EventRegistration.css";

const EventRegistration = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedEvent = location.state?.event || {};

  const [formData, setFormData] = useState({
    studentName: "",
    email: "",
    phone: "",
    danceStyle: "",
    experience: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const registration = {
      ...formData,
      eventId: selectedEvent.id,
      eventTitle: selectedEvent.title,
      registrationDate: new Date().toISOString(),
    };

    const existingRegistrations =
      JSON.parse(localStorage.getItem("eventRegistrations")) || [];

    localStorage.setItem(
      "eventRegistrations",
      JSON.stringify([...existingRegistrations, registration])
    );

    setSubmitted(true);
  };

  if (!selectedEvent.title) {
    return (
      <>
        <StudentNavbar />
        <div className="registration-page">
          <div className="registration-card missing-event">
            <h2>No Event Selected</h2>
            <p>Please select an event before registering.</p>
            <Link to="/student/events" className="registration-back-btn">
              Browse Events
            </Link>
          </div>
        </div>
        <StudentFooter />
      </>
    );
  }

  return (
    <>
      <StudentNavbar />

      <div className="registration-page">
        <div className="registration-header">
          <span className="registration-subtitle">
            BE A PART OF THE EXPERIENCE
          </span>
          <h1>Event Registration</h1>
          <p>
            Complete the form below to reserve your place in the event.
          </p>
        </div>

        {submitted ? (
          <div className="registration-card success-card">
            <div className="success-icon">✓</div>
            <h2>Registration Successful!</h2>
            <p>
              You have successfully registered for{" "}
              <strong>{selectedEvent.title}</strong>.
            </p>
            <p className="success-note">
              Your registration has been saved in this browser.
            </p>
            <Link to="/student/events" className="registration-submit-btn">
              Explore More Events
            </Link>
          </div>
        ) : (
          <div className="registration-layout">
            <div className="selected-event-card">
              <span className="event-category">
                {selectedEvent.category || "Selected Event"}
              </span>

              <h2>{selectedEvent.title}</h2>

              <div className="selected-event-details">
                <p>
                  <strong>Date:</strong>{" "}
                  {selectedEvent.date || "To be announced"}
                </p>
                <p>
                  <strong>Time:</strong>{" "}
                  {selectedEvent.time || "To be announced"}
                </p>
                <p>
                  <strong>Venue:</strong>{" "}
                  {selectedEvent.venue || "To be announced"}
                </p>
              </div>

              <p className="selected-event-description">
                {selectedEvent.description}
              </p>

              <Link to="/student/events" className="change-event-link">
                ← Choose another event
              </Link>
            </div>

            <div className="registration-card">
              <h2>Student Details</h2>
              <p className="form-intro">
                Please provide your details to complete registration.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="registration-form-grid">

                  <div className="form-group">
                    <label htmlFor="studentName">Student Name *</label>
                    <input
                      id="studentName"
                      type="text"
                      name="studentName"
                      placeholder="Enter your full name"
                      value={formData.studentName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Contact Number *</label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      pattern="[0-9]{10}"
                      maxLength="10"
                      title="Please enter a valid 10-digit phone number"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="danceStyle">Dance Style *</label>
                    <select
                      id="danceStyle"
                      name="danceStyle"
                      value={formData.danceStyle}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select dance style</option>
                      <option value="Bharatanatyam">Bharatanatyam</option>
                      <option value="Kathak">Kathak</option>
                      <option value="Contemporary">Contemporary</option>
                      <option value="Hip-Hop">Hip-Hop</option>
                      <option value="Bollywood">Bollywood</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="experience">Dance Experience *</label>
                    <select
                      id="experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select your experience</option>
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="message">
                      Additional Message (Optional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tell us anything else about your participation..."
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                </div>

                <button type="submit" className="registration-submit-btn">
                  Submit Registration
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      <StudentFooter />
    </>
  );
};

export default EventRegistration;
