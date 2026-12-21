
import React from "react";
import { useNavigate } from "react-router-dom";
import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";
import "../../Assets/Css/StudentCss/StudentEvents.css";

const events = [
  {
    id: 1,
    title: "Classical Dance Workshop",
    category: "Workshop",
    date: "15 January 2027",
    time: "10:00 AM - 1:00 PM",
    venue: "Taalora Dance Studio",
    description:
      "Learn classical dance techniques and improve your expressions with experienced instructors.",
  },
  {
    id: 2,
    title: "Inter-School Dance Competition",
    category: "Competition",
    date: "25 January 2027",
    time: "11:00 AM onwards",
    venue: "City Cultural Auditorium",
    description:
      "Showcase your talent and compete with dancers from different schools.",
  },
  {
    id: 3,
    title: "Bollywood Dance Auditions",
    category: "Audition",
    date: "5 February 2027",
    time: "2:00 PM - 5:00 PM",
    venue: "Taalora Dance Studio",
    description:
      "An opportunity for students to audition for upcoming stage performances.",
  },
  {
    id: 4,
    title: "Annual Dance Celebration",
    category: "Performance",
    date: "20 February 2027",
    time: "5:00 PM onwards",
    venue: "Grand Cultural Hall",
    description:
      "Celebrate dance, music and creativity with exciting student performances.",
  },
];

const StudentEvents = () => {
  const navigate = useNavigate();

  const handleRegistration = (event) => {
    navigate("/student/event-registration", {
      state: { event },
    });
  };

  return (
    <>
      <StudentNavbar />

      <div className="student-events-page">
        <div className="events-header">
          <span className="events-subtitle">
            EXPLORE • PARTICIPATE • PERFORM
          </span>

          <h1>Student Events</h1>

          <p>
            Discover exciting workshops, competitions, auditions and
            performances happening at Taalora.
          </p>
        </div>

        <div className="events-container">
          <div className="events-section-heading">
            <h2>Upcoming Events</h2>
            <p>Find your next opportunity to shine!</p>
          </div>

          <div className="events-grid">
            {events.map((event) => (
              <div className="student-event-card" key={event.id}>
                <span className="event-category">
                  {event.category}
                </span>

                <h3>{event.title}</h3>

                <p className="event-description">
                  {event.description}
                </p>

                <div className="event-details">
                  <p>
                    <strong>Date:</strong> {event.date}
                  </p>

                  <p>
                    <strong>Time:</strong> {event.time}
                  </p>

                  <p>
                    <strong>Venue:</strong> {event.venue}
                  </p>
                </div>

                <button
                  type="button"
                  className="event-register-btn"
                  onClick={() => handleRegistration(event)}
                >
                  Register Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <StudentFooter />
    </>
  );
};

export default StudentEvents;
