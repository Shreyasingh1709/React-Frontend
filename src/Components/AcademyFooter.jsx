
import React from "react";
import { Link } from "react-router-dom";
import "../Assets/Css/AcademyCss/AcademyPortal.css";

function AcademyFooter() {
  return (
    <footer className="taalora-footer portal-footer academy-footer">

      {/* FOOTER CONTENT */}
      <div className="footer-container">

        {/* FOOTER BRAND */}
        <div className="footer-brand">
          <h2>TAALORA</h2>

          <p>
            Manage your academy and connect
            with aspiring dancers through Taalora.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <Link to="/academy/dashboard">Dashboard</Link>
            </li>

            <li>
              <Link to="/academy/applications">Applications</Link>
            </li>

            <li>
              <Link to="/academy/appointments">Appointments</Link>
            </li>

            <li>
              <Link to="/academy/dance-styles">Dance Styles</Link>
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

export default AcademyFooter;
