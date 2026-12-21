import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";

import "../../Assets/Css/StudentCss/Apply.css";

const academyOptions = [
  "Nritya Kala Academy",
  "Rhythm Roots Dance Studio",
  "Lasya Dance Centre",
];

const danceStyles = [
  { value: "kathak", label: "Kathak" },
  { value: "bharatanatyam", label: "Bharatanatyam" },
  { value: "hip-hop", label: "Hip-Hop" },
  { value: "contemporary", label: "Contemporary" },
  { value: "bollywood", label: "Bollywood" },
  { value: "kuchipudi", label: "Kuchipudi" },
];

function Apply() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    academy: "",
    fullName: "",
    email: "",
    phone: "",
    danceStyle: "",
    experience: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    phone: "",
  });

  // Automatically select academy from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const academyName = params.get("academy");

    if (academyName && academyOptions.includes(academyName)) {
      setFormData((previous) => ({
        ...previous,
        academy: academyName,
      }));
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (name === "email" || name === "phone") {
      setErrors((previous) => ({
        ...previous,
        [name]: "",
      }));
    }
  };

  const validateEmail = () => {
    const emailPattern =
      /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailPattern.test(formData.email.trim())) {
      setErrors((previous) => ({
        ...previous,
        email: "Please enter a valid email address.",
      }));

      return false;
    }

    setErrors((previous) => ({
      ...previous,
      email: "",
    }));

    return true;
  };

  const validatePhone = () => {
    const phonePattern = /^[6-9][0-9]{9}$/;

    if (!phonePattern.test(formData.phone.trim())) {
      setErrors((previous) => ({
        ...previous,
        phone: "Please enter a valid 10-digit mobile number.",
      }));

      return false;
    }

    setErrors((previous) => ({
      ...previous,
      phone: "",
    }));

    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const emailValid = validateEmail();
    const phoneValid = validatePhone();

    if (!emailValid || !phoneValid) {
      return;
    }

    const application = {
      academy: formData.academy,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      danceStyle: formData.danceStyle,
      experience: formData.experience,
      message: formData.message,
      status: "Pending",
    };

    try {
      const existingApplications = JSON.parse(
        localStorage.getItem("studentApplications") || "[]"
      );

      if (!Array.isArray(existingApplications)) {
        throw new Error("Invalid applications data");
      }

      existingApplications.push(application);

      localStorage.setItem(
        "studentApplications",
        JSON.stringify(existingApplications)
      );

      navigate("/student/applications");
    } catch (error) {
      console.error("Unable to save application:", error);
      alert("Unable to save your application. Please try again.");
    }
  };

  return (
    <div className="link-button-page apply-page">
      <StudentNavbar />

      <main className="apply-main">
        <div className="page-header">
          <Typography component="h1">
            Apply to an Academy
          </Typography>

          <p className="page-lead">
            Complete the form below to apply to your preferred academy.
          </p>
        </div>

        <Box
          component="form"
          className="apply-form"
          onSubmit={handleSubmit}
        >
          <TextField
            select
            fullWidth
            required
            label="Academy"
            name="academy"
            value={formData.academy}
            onChange={handleChange}
          >
            <MenuItem value="" disabled>
              Select an academy
            </MenuItem>

            {academyOptions.map((academy) => (
              <MenuItem key={academy} value={academy}>
                {academy}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            required
            label="Full name"
            name="fullName"
            autoComplete="name"
            value={formData.fullName}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            required
            type="email"
            label="Email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={validateEmail}
            error={Boolean(errors.email)}
            helperText={errors.email}
          />

          <TextField
            fullWidth
            required
            type="tel"
            label="Phone number"
            name="phone"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            onBlur={validatePhone}
            error={Boolean(errors.phone)}
            helperText={errors.phone}
          />

          <TextField
            select
            fullWidth
            required
            label="Dance style"
            name="danceStyle"
            value={formData.danceStyle}
            onChange={handleChange}
          >
            <MenuItem value="" disabled>
              Select a dance style
            </MenuItem>

            {danceStyles.map((style) => (
              <MenuItem key={style.value} value={style.value}>
                {style.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            fullWidth
            required
            label="Experience level"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
          >
            <MenuItem value="" disabled>
              Select your experience level
            </MenuItem>

            <MenuItem value="beginner">Beginner</MenuItem>
            <MenuItem value="intermediate">Intermediate</MenuItem>
            <MenuItem value="advanced">Advanced</MenuItem>
          </TextField>

          <TextField
            fullWidth
            multiline
            rows={4}
            label="Why would you like to join?"
            name="message"
            value={formData.message}
            onChange={handleChange}
          />

          <div className="form-actions">
            <Button type="submit" variant="contained">
              Submit Application
            </Button>

            <Link
              to="/student/academy-details"
              className="button-link button-secondary"
            >
              Back to Academy Details
            </Link>
          </div>
        </Box>
      </main>

      <StudentFooter />
    </div>
  );
}

export default Apply;