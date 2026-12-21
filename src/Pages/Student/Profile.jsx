
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Paper,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";

import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";
import "../../Assets/Css/StudentCss/Profile.css";

function StudentProfile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    location: "",
  });

  useEffect(() => {
    const savedProfile = JSON.parse(
      localStorage.getItem("studentDetails") || "{}"
    );

    setProfile({
      name: savedProfile.name || "-",
      email: savedProfile.email || "-",
      phone: savedProfile.phone || "-",
      dateOfBirth: savedProfile.dateOfBirth || "-",
      gender: savedProfile.gender || "-",
      location: savedProfile.location || "-",
    });
  }, []);

  const formatDate = (date) => {
    if (!date || date === "-") return "-";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const profileDetails = [
    { label: "Name", value: profile.name },
    { label: "Email", value: profile.email },
    { label: "Phone number", value: profile.phone },
    { label: "Date of birth", value: formatDate(profile.dateOfBirth) },
    { label: "Gender", value: profile.gender },
    { label: "Location", value: profile.location },
  ];

  return (
    <div className="student-profile-display-page">
      <StudentNavbar />

      <main className="student-profile-display-main">
        <Box className="page-header">
          <Typography component="h1" variant="h4">
            My Profile
          </Typography>

          <Typography className="page-lead">
            Review your personal details and contact information.
          </Typography>
        </Box>

        <Paper className="student-profile-display-card" elevation={0}>
          <Box component="ul" className="student-profile-info-list">
            {profileDetails.map((detail) => (
              <li key={detail.label}>
                <Typography component="strong">
                  {detail.label}:
                </Typography>

                <Typography component="span">
                  {detail.value}
                </Typography>
              </li>
            ))}
          </Box>

          <Box className="student-profile-display-actions">
            <Button
              component={Link}
              to="/student/edit-profile"
              variant="contained"
              className="profile-edit-button"
            >
              Edit Profile
            </Button>

            <Button
              component={Link}
              to="/student/dashboard"
              variant="outlined"
              className="profile-back-button"
            >
              Back to dashboard
            </Button>
          </Box>
        </Paper>
      </main>

      <StudentFooter />
    </div>
  );
}

export default StudentProfile;
