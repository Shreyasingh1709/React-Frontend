
import React from "react";
import { Link } from "react-router-dom";
import "../Assets/Css/StudentCss/StudentPortal.css";

function StudentFooter() {
  return (
    <footer className="taalora-footer portal-footer student-footer">

      <div className="footer-container">

        {/* FOOTER BRAND */}

        <div className="footer-brand">
          <h2>TAALORA</h2>

          <p>
            Your dance journey, all in one place.
            Discover academies, explore dance styles
            and follow your passion.
          </p>
        </div>

        {/* QUICK LINKS */}

        <div className="footer-column">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <Link to="/student/dashboard">Dashboard</Link>
            </li>

            <li>
              <Link to="/student/applications">My Applications</Link>
            </li>

            <li>
              <Link to="/student/appointments">Appointments</Link>
            </li>

            <li>
              <Link to="/student/profile">My Profile</Link>
            </li>
          </ul>
        </div>

        {/* HELP AND SUPPORT */}

        <div className="footer-column">
          <h3>Help &amp; Support</h3>

          <ul>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>

            <li>
              <Link to="/quick-enquiry">Quick Enquiry</Link>
            </li>

            <li>
              <Link to="/faq">FAQs</Link>
            </li>

            <li>
              <Link to="/terms-and-conditions">
                Terms and Conditions
              </Link>
            </li>

            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>
          </ul>
        </div>

      </div>

      {/* COPYRIGHT */}

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Taalora. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default StudentFooter;
