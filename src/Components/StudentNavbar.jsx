
import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "../Assets/Css/StudentCss/StudentPortal.css";

function StudentNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const currentPath = location.pathname;

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const studentLinks = [
    { label: "Dashboard", path: "/student/dashboard" },
    { label: "Browse Academies", path: "/student/academies" },
    { label: "Dance Styles", path: "/student/dance-styles" },
    { label: "Applications", path: "/student/applications" },
    { label: "Appointments", path: "/student/appointments" },
    { label: "Payments", path: "/student/payment" },
    { label: "Profile", path: "/student/profile" },
  ];

  // DESKTOP ACTIVE LINK STYLE
  const getNavLinkClass = (path) => {
    return currentPath === path ? "student-nav-active" : "";
  };

  return (
    <nav className="site-nav student-navbar" aria-label="Student navigation">

      {/* LOGO */}
      <Link
        to="/"
        className="student-navbar-logo"
        onClick={closeMenu}
      >
        <img
          src="/assets/Home/Logo.png"
          alt="Taalora home"
          width="100"
          height="70"
        />
      </Link>

      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        className="student-menu-toggle"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* NAVIGATION LINKS */}
      <ul className={`nav-link student-nav-links ${menuOpen ? "menu-open" : ""}`}>

        {/* HOME */}
        <li>
          <Link
            to="/"
            onClick={closeMenu}
            className={currentPath === "/" ? "student-nav-active" : ""}
          >
            Home
          </Link>
        </li>

        {/* STUDENT LINKS */}
        {studentLinks.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end
              onClick={closeMenu}
              className={getNavLinkClass(item.path)}
            >
              {item.label}
            </NavLink>
          </li>
        ))}

        {/* LOGOUT */}
        <li>
          <Link
            to="/"
            className="student-logout-link"
            onClick={closeMenu}
          >
            Log out
          </Link>
        </li>

      </ul>
    </nav>
  );
}

export default StudentNavbar;
