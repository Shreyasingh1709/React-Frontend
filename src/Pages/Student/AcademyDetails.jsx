import React from "react";
import { Link } from "react-router-dom";

import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";

import "../../Assets/Css/StudentCss/AcademiesDetail.css";

const academyDetails = [
  {
    id: "nritya-kala",
    name: "Nritya Kala Academy",
    location: "Jaipur, Rajasthan",
    description:
      "Nritya Kala Academy offers welcoming classes in Indian classical dance for learners of all ages. Students build technique while learning the stories and traditions behind each form.",
    styles: "Kathak, Bharatanatyam",
    classes:
      "Beginner and intermediate Kathak, plus Bharatanatyam for all levels.",
    image: "/assets/Academy/Dance studio.png",
    alt: "Dance studio at Nritya Kala Academy",
  },
  {
    id: "rhythm-roots",
    name: "Rhythm Roots Dance Studio",
    location: "Pune, Maharashtra",
    description:
      "Build confidence and musicality through energetic classes for beginners and experienced dancers.",
    styles: "Hip-Hop, Contemporary, Bollywood",
    classes: "",
    image: "/assets/Academy/group practicing contemporary dance.jpg",
    alt: "Dancers practicing at Rhythm Roots Dance Studio",
  },
  {
    id: "lasya-centre",
    name: "Lasya Dance Centre",
    location: "Chennai, Tamil Nadu",
    description:
      "Study expressive classical dance, technique, rhythm, and stage presentation in supportive classes.",
    styles: "Bharatanatyam, Kuchipudi",
    classes: "",
    image: "/assets/Academy/Claasical dance.png",
    alt: "Classical dance practice at Lasya Dance Centre",
  },
];

function AcademyDetail() {
  return (
    <div className="link-button-page academy-page">
      <StudentNavbar />

      <main className="academies-main">
        <div className="page-header">
          <h1>Academy Details</h1>

          <p className="page-lead">
            Explore these sample academy profiles and apply to a class
            that fits your interests.
          </p>
        </div>

        <div className="card-grid">
          {academyDetails.map((academy) => (
            <section
              className="academy-card"
              id={academy.id}
              key={academy.id}
            >
              <img
                src={academy.image}
                alt={academy.alt}
                loading="lazy"
              />

              <div className="card-body">
                <h2>{academy.name}</h2>

                <p className="card-meta">{academy.location}</p>

                <p>{academy.description}</p>

                <p>
                  <strong>Dance styles:</strong> {academy.styles}
                </p>

                {academy.classes && (
                  <p>
                    <strong>Classes:</strong> {academy.classes}
                  </p>
                )}

                <div className="page-actions">
                  <Link
                    to={`/student/apply?academy=${encodeURIComponent(
                      academy.name
                    )}`}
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
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="page-actions academy-back-action">
          <Link
            to="/student/academies"
            className="button-link button-secondary"
          >
            Back to Academies
          </Link>
        </div>
      </main>

      <StudentFooter />
    </div>
  );
}

export default AcademyDetail;