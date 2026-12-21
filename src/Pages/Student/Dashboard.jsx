
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";

import "../../Assets/Css/StudentCss/Dashboard.css";


function Dashboard() {
  const [student, setStudent] = useState({
    name: "",
    location: "",
  });

  useEffect(() => {
    const savedStudent = JSON.parse(
      localStorage.getItem("studentDetails") || "{}"
    );

    setStudent({
      name: savedStudent.name || "",
      location: savedStudent.location || "",
    });
  }, []);

  return (
    <div className="link-button-page">
      <StudentNavbar />

      <main className="student-dashboard-main">
        <div className="page-header">
          <h1>
            Welcome{student.name ? `, ${student.name}` : "!"}
          </h1>
          <p className="page-lead">
            Here is a quick look at your dance learning journey.
          </p>
        </div>

        <div className="dashboard-grid">
          <section className="dashboard-card">
            <h2>Profile Summary</h2>

            <ul className="info-list">
              <li>
                <strong>Name:</strong>{" "}
                <span>{student.name || "-"}</span>
              </li>
              <li>
                <strong>Location:</strong>{" "}
                <span>{student.location || "-"}</span>
              </li>
            </ul>

            <p>
              <Link className="student-dashboard-cta" to="/student/profile">
  View Profile
</Link>
            </p>
          </section>

          <section className="dashboard-card">
            <h2>Enrolled Academies</h2>

            <ul className="info-list">
              <li>Nritya Kala Academy — Kathak</li>
              <li>Lasya Dance Centre — Bharatanatyam</li>
            </ul>

            <p>
              <Link className="student-dashboard-cta" to="/student/academies">
  Discover more academies
</Link>
            </p>
          </section>

          <section className="dashboard-card">
            <h2>Dance Styles</h2>

            <ul className="info-list">
              <li>Kathak</li>
              <li>Bharatanatyam</li>
            </ul>

            <p>
             <Link className="student-dashboard-cta" to="/student/dance-styles">
  Explore dance styles
</Link>
            </p>
          </section>
        </div>
      </main>

      <StudentFooter />
    </div>
  );
}

export default Dashboard;
