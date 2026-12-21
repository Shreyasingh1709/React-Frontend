
import React from "react";
import { Link } from "react-router-dom";

import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";

import "../../Assets/Css/StudentCss/AcademiesDetail.css";

function RhythmRootsDetail() {
  return (
    <div className="academy-page">
      <StudentNavbar />

      <main className="academies-main">

        {/* Page Header */}
        <section className="page-header">
          <h1>Rhythm Roots Dance Studio</h1>
          <p className="page-lead">
            Express yourself through movement, music and creativity
            in Pune, Maharashtra.
          </p>
        </section>

        {/* Academy Introduction */}
        <section className="academy-detail-container">

          <div className="academy-detail-image-wrapper">
            <img
              src="/assets/Academy/group practicing contemporary dance.jpg"
              alt="Dancers practicing at Rhythm Roots Dance Studio"
              className="academy-detail-image"
            />
          </div>

          <div className="academy-detail-content">
            <h2>Welcome to Rhythm Roots Dance Studio</h2>

            <p>
              Rhythm Roots Dance Studio is a creative space for dancers
              who want to explore different dance styles, improve their
              movement and develop confidence through music and
              choreography.
            </p>

            <p>
              Our training focuses on body coordination, rhythm,
              flexibility, musicality and self-expression. Whether
              you are a beginner or an experienced dancer, you can
              discover your own style in a supportive environment.
            </p>

            <p><strong>Location:</strong> Pune, Maharashtra</p>
            <p><strong>Experience Level:</strong> Beginner to Advanced</p>
            <p><strong>Suitable For:</strong> Teenagers and adults</p>
          </div>

        </section>

        {/* Dance Styles */}
        <section className="academy-info-section">
          <h2>Our Dance Styles</h2>

          <div className="academy-info-grid">

            <div className="academy-info-card">
              <h3>Hip-Hop</h3>
              <p>
                Learn energetic movements, freestyle techniques,
                grooves and urban dance choreography.
              </p>
            </div>

            <div className="academy-info-card">
              <h3>Contemporary</h3>
              <p>
                Explore creative movements, flexibility, body control
                and emotional expression through contemporary dance.
              </p>
            </div>

            <div className="academy-info-card">
              <h3>Bollywood</h3>
              <p>
                Enjoy expressive choreography inspired by Indian
                cinema, music and energetic dance movements.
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
                <li>Hip-Hop Beginners</li>
                <li>Intermediate Hip-Hop</li>
                <li>Contemporary Dance</li>
                <li>Bollywood Dance</li>
                <li>Advanced Choreography</li>
                <li>Group Dance Practice</li>
              </ul>
            </div>

            <div className="academy-info-card">
              <h2>Facilities and Learning Environment</h2>

              <ul>
                <li>Modern dance practice studio</li>
                <li>Experienced dance trainers</li>
                <li>Group choreography sessions</li>
                <li>Music-based dance training</li>
                <li>Performance and showcase opportunities</li>
                <li>Friendly and energetic environment</li>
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
              <p>9:00 AM – 8:00 PM</p>
            </div>

            <div className="academy-info-card">
              <h3>Learning Levels</h3>
              <p>Beginner, Intermediate and Advanced</p>
            </div>

            <div className="academy-info-card">
              <h3>Age Groups</h3>
              <p>Teenagers and adults</p>
            </div>

          </div>
        </section>

        {/* Instructors */}
        <section className="academy-info-section">
          <h2>Our Instructors</h2>

          <p>
            Our instructors guide students through choreography,
            movement techniques, rhythm and performance preparation.
            Training encourages creativity, teamwork and individual
            expression.
          </p>

          <p>
            Instructor names and individual profiles can be added
            when the academy information is available.
          </p>
        </section>

        {/* Action Buttons */}
        <section className="page-actions">

          <Link
            to="/student/apply?academy=Rhythm%20Roots%20Dance%20Studio"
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

export default RhythmRootsDetail;
