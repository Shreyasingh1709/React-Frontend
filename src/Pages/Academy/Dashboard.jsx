import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";

import AcademyNavbar from "../../Components/AcademyNavbar";
import AcademyFooter from "../../Components/AcademyFooter";

import "../../Assets/Css/AcademyCss/Dashboard.css";

function Dashboard() {
  const [academy, setAcademy] = useState(null);

  useEffect(() => {
    const savedAcademy = localStorage.getItem("academyDetails");

    if (savedAcademy) {
      try {
        setAcademy(JSON.parse(savedAcademy));
      } catch (error) {
        console.error("Unable to load academy details:", error);
      }
    }
  }, []);

  const dashboardCards = [
    {
      title: "Total Students",
      value: "48",
      description: "Active students",
      link: "/academy/students",
      button: "View Students",
    },
    {
      title: "Pending Applications",
      value: "5",
      description: "Applications waiting for review",
      link: "/academy/applications",
      button: "View Applications",
    },
    {
      title: "Upcoming Appointments",
      value: "3",
      description: "Appointments scheduled this week",
      link: "/academy/appointments",
      button: "View Appointments",
    },
    {
      title: "Monthly Payment Summary",
      value: "₹82,500",
      description: "Sample fees received this month",
      link: "/academy/payments",
      button: "View Payments",
    },
  ];

  return (
    <div className="academy-dashboard-page">
      <AcademyNavbar />

      <main className="academy-dashboard-main">
        <Box className="academy-dashboard-welcome">
          <Typography variant="h4" component="h1">
            Welcome, {academy?.academyName || "Academy"}!
          </Typography>

          <Typography variant="body1">
            Manage your academy, students, applications, and appointments
            from your dashboard.
          </Typography>
        </Box>

        <Box className="academy-dashboard-section">
          <Typography variant="h5" component="h2">
            Dashboard Overview
          </Typography>

          <div className="dashboard-grid">
            {dashboardCards.map((card) => (
              <div className="dashboard-card" key={card.title}>
                <h3>{card.title}</h3>

                <h2>{card.value}</h2>

                <p>{card.description}</p>

                <Button
                  component={Link}
                  to={card.link}
                  variant="contained"
                  className="academy-dashboard-button"
                >
                  {card.button}
                </Button>
              </div>
            ))}
          </div>
        </Box>
      </main>

      <AcademyFooter />
    </div>
  );
}

export default Dashboard;