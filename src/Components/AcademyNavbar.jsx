
import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "../Assets/Css/AcademyCss/AcademyPortal.css";

function AcademyNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const currentPath = location.pathname;

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const academyLinks = [
    { label: "Dashboard", path: "/academy/dashboard" },
    { label: "Applications", path: "/academy/applications" },
    { label: "Students", path: "/academy/students" },
    { label: "Appointments", path: "/academy/appointments" },
    { label: "Attendance", path: "/academy/attendance" },
    { label: "Schedules", path: "/academy/schedules" },
    { label: "Payments", path: "/academy/payments" },
    { label: "Dance Styles", path: "/academy/dance-styles" },
  ];

  // CHECK ACTIVE PAGE
  const getNavLinkClass = (path) => {
    return currentPath === path ? "academy-nav-active" : "";
  };

  return (
    <nav className="site-nav academy-navbar" aria-label="Academy navigation">

      {/* LOGO */}
      <Link
        to="/"
        className="academy-navbar-logo"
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
        className="academy-menu-toggle"
        aria-label={
          menuOpen ? "Close navigation menu" : "Open navigation menu"
        }
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* NAVIGATION LINKS */}
      <ul
        className={`nav-link academy-nav-links ${
          menuOpen ? "menu-open" : ""
        }`}
      >

        {/* HOME */}
        <li>
          <Link
            to="/"
            onClick={closeMenu}
            className={currentPath === "/" ? "academy-nav-active" : ""}
          >
            Home
          </Link>
        </li>

        {/* ACADEMY LINKS */}
        {academyLinks.map((item) => (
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
            className="academy-logout-link"
            onClick={closeMenu}
          >
            Log out
          </Link>
        </li>

      </ul>
    </nav>
  );
}

export default AcademyNavbar;
