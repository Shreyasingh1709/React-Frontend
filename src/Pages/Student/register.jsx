import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
  Alert,
} from "@mui/material";

import "../../Assets/Css/StudentCss/register.css";

const StudentRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    dob: "",
    gender: "",
    location: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const validateEmail = (email) => {
    const emailPattern =
      /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    return emailPattern.test(email);
  };

  const validateMobile = (phone) => {
    const mobilePattern = /^[6-9][0-9]{9}$/;

    return mobilePattern.test(phone);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const {
      name,
      email,
      phone,
      password,
      confirmPassword,
      dob,
      gender,
      location,
    } = formData;

    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!validateMobile(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    const studentDetails = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      dob,
      gender,
      location: location.trim(),
    };

    try {
      localStorage.setItem(
        "studentDetails",
        JSON.stringify(studentDetails)
      );

      setSuccess("Registration successful!");

      navigate("/student/dashboard");
    } catch (storageError) {
      setError("Unable to save your details. Please try again.");
    }
  };

  return (
    <Box component="main" className="student-register-page">
      <Box className="student-register-container">

        {/* LEFT IMAGE SECTION */}

        <Box className="student-register-image">
          <Box className="student-register-image-overlay">
            <Typography
              variant="h3"
              className="student-image-heading"
            >
              Discover Your Rhythm
            </Typography>

            <Typography className="student-image-description">
              Every step tells a story. Begin your dance journey
              with Taalora and let your passion move you.
            </Typography>
          </Box>
        </Box>

        {/* RIGHT FORM SECTION */}

        <Box className="student-register-form-section">
          <Box className="student-register-form-content">

            <Box className="student-register-header">
              <Typography
                variant="h4"
                className="student-register-title"
              >
                Student Registration
              </Typography>

              <Typography className="student-register-subtitle">
                Register with Taalora and begin your dance journey!
              </Typography>
            </Box>

            {error && (
              <Alert
                severity="error"
                className="student-register-alert"
              >
                {error}
              </Alert>
            )}

            {success && (
              <Alert
                severity="success"
                className="student-register-alert"
              >
                {success}
              </Alert>
            )}

            <Box
              component="form"
              onSubmit={handleSubmit}
              className="student-register-form"
            >

              {/* FULL NAME */}

              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              {/* EMAIL */}

              <TextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              {/* PHONE */}

              <TextField
                fullWidth
                label="Phone Number"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                required
                inputProps={{ maxLength: 10 }}
              />

              {/* PASSWORD */}

              <TextField
                fullWidth
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              {/* CONFIRM PASSWORD */}

              <TextField
                fullWidth
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />

              {/* DATE OF BIRTH */}

              <Box className="date-of-birth-field">
                <Typography
                  component="label"
                  htmlFor="dateOfBirth"
                  className="date-of-birth-label"
                >
                  Date of birth
                </Typography>
              
                <TextField
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth || ""}
                  onChange={handleChange}
                  fullWidth
                />
              </Box>
              

              {/* GENDER */}

              <TextField
                fullWidth
                select
                label="Gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Non-binary">Non-binary</MenuItem>
                <MenuItem value="Prefer not to say">
                  Prefer not to say
                </MenuItem>
              </TextField>

              {/* LOCATION */}

              <TextField
                fullWidth
                label="Location"
                name="location"
                placeholder="City, State"
                value={formData.location}
                onChange={handleChange}
              />

              {/* REGISTER BUTTON */}

              <Button
                type="submit"
                variant="contained"
                fullWidth
                className="student-register-button"
              >
                Register
              </Button>

            </Box>

            {/* LOGIN LINK */}

            <Typography className="student-login-link">
              Already have an account?{" "}
              <Link to="/login">Login here</Link>
            </Typography>

          </Box>
        </Box>

      </Box>
    </Box>
  );
};

export default StudentRegister;