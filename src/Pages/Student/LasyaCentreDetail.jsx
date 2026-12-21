
import React from "react";
import { Link } from "react-router-dom";

import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";

import "../../Assets/Css/StudentCss/AcademiesDetail.css";

function LasyaCentreDetail() {
  return (
    <div className="academy-page">
      <StudentNavbar />

      <main className="academies-main">

        {/* Page Header */}
        <section className="page-header">
          <h1>Lasya Dance Centre</h1>
          <p className="page-lead">
            Experience the grace and tradition of Indian classical dance
            in Chennai, Tamil Nadu.
          </p>
        </section>

        {/* Academy Introduction */}
        <section className="academy-detail-container">

          <div className="academy-detail-image-wrapper">
            <img
              src="/assets/Academy/Claasical dance.png"
              alt="Classical dance practice at Lasya Dance Centre"
              className="academy-detail-image"
            />
          </div>

          <div className="academy-detail-content">
            <h2>Welcome to Lasya Dance Centre</h2>

            <p>
              Lasya Dance Centre is dedicated to preserving and
              teaching the beauty of Indian classical dance.
              Students explore traditional movements, expressions,
              rhythm and storytelling through structured dance training.
            </p>

            <p>
              Our learning environment encourages discipline,
              creativity and confidence. Students develop their
              dance techniques while understanding the cultural
              significance and artistic expression of classical dance.
            </p>

            <p><strong>Location:</strong> Chennai, Tamil Nadu</p>
            <p><strong>Experience Level:</strong> Beginner to Advanced</p>
            <p><strong>Suitable For:</strong> Children, teenagers and adults</p>
          </div>

        </section>

        {/* Dance Styles */}
        <section className="academy-info-section">
          <h2>Our Dance Styles</h2>

          <div className="academy-info-grid">

            <div className="academy-info-card">
              <h3>Bharatanatyam</h3>
              <p>
                Learn traditional postures, expressive hand gestures,
                rhythmic footwork and storytelling through one of
                India's oldest classical dance forms.
              </p>
            </div>

            <div className="academy-info-card">
              <h3>Kuchipudi</h3>
              <p>
                Explore graceful movements, expressive storytelling,
                rhythmic patterns and traditional performance
                techniques through Kuchipudi dance.
              </p>
            </div>

          </div>
        </section>

        {/* Classes and Facilities */}
        <section className="academy-info-section">
          <div className="academy-info-grid">

            <div className="academy-info-card">
              <h2>Available Classes</h2>

              <ul>
                <li>Bharatanatyam Beginners</li>
                <li>Bharatanatyam Intermediate</li>
                <li>Bharatanatyam Advanced</li>
                <li>Kuchipudi Beginners</li>
                <li>Kuchipudi Intermediate</li>
                <li>Classical Dance Practice Sessions</li>
              </ul>
            </div>

            <div className="academy-info-card">
              <h2>Facilities and Learning Environment</h2>

              <ul>
                <li>Dedicated classical dance studio</li>
                <li>Traditional dance training</li>
                <li>Individual practice guidance</li>
                <li>Rhythm and expression training</li>
                <li>Stage performance preparation</li>
                <li>Supportive learning environment</li>
              </ul>
            </div>

          </div>
        </section>

        {/* Class Information */}
        <section className="academy-info-section">
          <h2>Class Information</h2>

          <div className="academy-info-grid">

            <div className="academy-info-card">
              <h3>Class Timings</h3>
              <p>Monday to Saturday</p>
              <p>7:00 AM – 6:00 PM</p>
            </div>

            <div className="academy-info-card">
              <h3>Learning Levels</h3>
              <p>Beginner, Intermediate and Advanced</p>
            </div>

            <div className="academy-info-card">
              <h3>Age Groups</h3>
              <p>Children, teenagers and adults</p>
            </div>

          </div>
        </section>

        {/* Instructors */}
        <section className="academy-info-section">
          <h2>Our Instructors</h2>

          <p>
            Students receive guidance in classical dance techniques,
            posture, rhythm, hand gestures and expressive movements.
            Training focuses on developing a strong foundation
            and preparing students for classical dance performances.
          </p>

          <p>
            Instructor names and individual profiles can be added
            when the academy information is available.
          </p>
        </section>

        {/* Action Buttons */}
        <section className="page-actions">

          <Link
            to="/student/apply?academy=Lasya%20Dance%20Centre"
            className="button-link"
          >
            Apply Now
          </Link>

          <Link
            to="/student/appointments"
            className="button-link button-secondary"
          >
            Book Appointment
          </Link>

          <Link
            to="/student/academies"
            className="button-link button-secondary"
          >
            Back to Academies
          </Link>

        </section>

      </main>

      <StudentFooter />
    </div>
  );
}

export default LasyaCentreDetail;
