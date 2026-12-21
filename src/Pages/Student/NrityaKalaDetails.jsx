
import React from "react";
import { Link } from "react-router-dom";

import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";

import "../../Assets/Css/StudentCss/AcademiesDetail.css";

function NrityaKalaDetail() {
  return (
    <div className="academy-page">
      <StudentNavbar />

      <main className="academies-main">

        {/* Page Header */}
        <section className="page-header">
          <h1>Nritya Kala Academy</h1>
          <p className="page-lead">
            Discover the beauty of Indian classical dance in Jaipur, Rajasthan.
          </p>
        </section>

        {/* Academy Image and Introduction */}
        <section className="academy-detail-container">

          <div className="academy-detail-image-wrapper">
            <img
              src="/assets/Academy/Dance studio.png"
              alt="Nritya Kala Academy dance studio"
              className="academy-detail-image"
            />
          </div>

          <div className="academy-detail-content">
            <h2>Welcome to Nritya Kala Academy</h2>

            <p>
              Nritya Kala Academy is dedicated to teaching traditional
              Indian classical dance in a welcoming and supportive
              environment. Students develop discipline, creativity,
              confidence and artistic expression through structured
              dance training.
            </p>

            <p>
              Whether you are beginning your dance journey or improving
              your existing skills, our classes help you grow as a dancer
              while understanding the cultural heritage of Indian dance.
            </p>

            <p><strong>Location:</strong> Jaipur, Rajasthan</p>
            <p><strong>Experience Level:</strong> Beginner to Intermediate</p>
            <p><strong>Suitable For:</strong> Children, teenagers and adults</p>
          </div>

        </section>

        {/* Dance Styles */}
        <section className="academy-info-section">
          <h2>Our Dance Styles</h2>

          <div className="academy-info-grid">

            <div className="academy-info-card">
              <h3>Kathak</h3>
              <p>
                Learn graceful movements, footwork, rhythmic patterns,
                spins and storytelling through one of India's major
                classical dance traditions.
              </p>
            </div>

            <div className="academy-info-card">
              <h3>Bharatanatyam</h3>
              <p>
                Explore expressive gestures, traditional postures,
                rhythm and storytelling through this beautiful
                South Indian classical dance form.
              </p>
            </div>

          </div>
        </section>

        
{/* Available Classes and Facilities */}

<section className="academy-info-section">
  <div className="academy-info-grid">

    {/* Available Classes Card */}
    <div className="academy-info-card">
      <h2>Available Classes</h2>

      <ul>
        <li>Beginner Kathak</li>
        <li>Intermediate Kathak</li>
        <li>Bharatanatyam Beginners</li>
        <li>Bharatanatyam Intermediate</li>
        <li>Classical Dance Practice Sessions</li>
      </ul>
    </div>

    {/* Facilities Card */}
    <div className="academy-info-card">
      <h2>Facilities and Learning Environment</h2>

      <ul>
        <li>Spacious dance practice studio</li>
        <li>Experienced dance instructors</li>
        <li>Individual practice guidance</li>
        <li>Regular dance practice sessions</li>
        <li>Stage performance opportunities</li>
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
              <p>8:00 AM – 7:00 PM</p>
            </div>

            <div className="academy-info-card">
              <h3>Learning Levels</h3>
              <p>Beginner and Intermediate</p>
            </div>

            <div className="academy-info-card">
              <h3>Age Groups</h3>
              <p>Children, teenagers and adults</p>
            </div>

          </div>
        </section>

        {/* Instructor Information */}
        <section className="academy-info-section">
          <h2>Our Instructors</h2>

          <p>
            Students receive guidance from trained dance instructors
            who help them improve their technique, rhythm, posture
            and performance skills.
          </p>

          <p>
            Instructor names and individual profiles can be added
            here when the academy information is available.
          </p>
        </section>

        {/* Action Buttons */}
        <section className="page-actions">

          <Link
            to="/student/apply?academy=Nritya%20Kala%20Academy"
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

export default NrityaKalaDetail;
