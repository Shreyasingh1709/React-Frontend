
import React, { useState } from "react";
import { Link } from "react-router-dom";

import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";

import "../../Assets/Css/StudentCss/Applications.css";

// Three existing sample applications
const sampleApplications = [
  {
    id: "sample-1",
    academy: "Nritya Kala Academy",
    danceStyle: "Kathak",
    applicationDate: "20 August 2026",
    status: "Under review",
  },
  {
    id: "sample-2",
    academy: "Lasya Dance Centre",
    danceStyle: "Bharatanatyam",
    applicationDate: "12 August 2026",
    status: "Accepted",
  },
  {
    id: "sample-3",
    academy: "Rhythm Roots Dance Studio",
    danceStyle: "Contemporary",
    applicationDate: "5 August 2026",
    status: "Waitlisted",
  },
];

// Format dance style
function formatDanceStyle(style) {
  if (!style) return "-";

  return style
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("-");
}

// Format application date
function formatApplicationDate(date) {
  if (!date) {
    return new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  if (isNaN(new Date(date).getTime())) {
    return date;
  }

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Load saved applications
function getApplications() {
  try {
    const savedApplications = JSON.parse(
      localStorage.getItem("studentApplications") || "[]"
    );

    if (!Array.isArray(savedApplications)) {
      return sampleApplications;
    }

    const formattedApplications = savedApplications.map(
      (application, index) => ({
        id: application.id || `saved-${index}`,
        academy: application.academy || "-",
        danceStyle: formatDanceStyle(application.danceStyle),
        applicationDate: formatApplicationDate(
          application.applicationDate
        ),
        status: application.status || "Under review",
      })
    );

    return [
      ...sampleApplications,
      ...formattedApplications,
    ];
  } catch (error) {
    console.error("Unable to load applications:", error);
    return sampleApplications;
  }
}

function Applications() {
  const [applications] = useState(getApplications);

  return (
    <div className="link-button-page applications-page">
      <StudentNavbar />

      <main className="applications-main">
        <div className="page-header">
          <h1>My Applications</h1>

          <p className="page-lead">
            Track the status of your dance academy class applications.
          </p>
        </div>

        <div className="table-wrap">
          <table className="applications-table">
            <thead>
              <tr>
                <th>Academy name</th>
                <th>Dance style</th>
                <th>Application date</th>
                <th>Application status</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((application) => (
                <tr key={application.id}>
                  <td>{application.academy}</td>
                  <td>{application.danceStyle}</td>
                  <td>{application.applicationDate}</td>
                  <td>
                    <span
                      className={`application-status ${application.status
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {application.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {applications.length === 0 && (
            <p className="applications-empty">
              You haven't submitted any applications yet.
            </p>
          )}
        </div>

        <div className="page-actions">
          <Link to="/student/academies" className="button-link">
            Browse Academies
          </Link>
        </div>
      </main>

      <StudentFooter />
    </div>
  );
}

export default Applications;
