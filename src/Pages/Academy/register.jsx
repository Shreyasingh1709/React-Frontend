import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  Typography,
  Alert,
} from "@mui/material";

import "../../Assets/Css/AcademyCss/register.css";

const AcademyRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    academyName: "",
    ownerName: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
    description: "",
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
      academyName,
      ownerName,
      email,
      phone,
      address,
      password,
      confirmPassword,
      description,
    } = formData;

    if (
      !academyName.trim() ||
      !ownerName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !address.trim() ||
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

    const academyDetails = {
      academyName: academyName.trim(),
      ownerName: ownerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      description: description.trim(),
    };

    try {
      localStorage.setItem(
        "academyDetails",
        JSON.stringify(academyDetails)
      );

      setSuccess("Academy registration successful!");

      navigate("/academy/dashboard");
    } catch (storageError) {
      setError("Unable to save your details. Please try again.");
    }
  };

  return (
    <Box className="academy-register-page">
      <Box className="academy-register-container">

        {/* LEFT IMAGE SECTION */}
        <Box className="academy-register-image">
          <Box className="academy-register-image-overlay">
            <Typography
              variant="h3"
              className="academy-image-heading"
            >
              Discover Your Rhythm
            </Typography>

            <Typography className="academy-image-description">
              Every step tells a story. Join Taalora and
              showcase your academy to a community of
              passionate dancers.
            </Typography>
          </Box>
        </Box>

        {/* RIGHT FORM SECTION */}
        <Box className="academy-register-form-section">
          <Box className="academy-register-form-content">

            <Typography
              variant="h4"
              className="academy-register-title"
            >
              Register Your Academy
            </Typography>

            <Typography className="academy-register-subtitle">
              Register with Taalora and grow your dance community!
            </Typography>

            {error && (
              <Alert
                severity="error"
                className="academy-register-alert"
              >
                {error}
              </Alert>
            )}

            {success && (
              <Alert
                severity="success"
                className="academy-register-alert"
              >
                {success}
              </Alert>
            )}

            <Box
              component="form"
              onSubmit={handleSubmit}
              className="academy-register-form"
            >

              <TextField
                fullWidth
                label="Academy Name"
                name="academyName"
                value={formData.academyName}
                onChange={handleChange}
                required
                size="small"
              />

              <TextField
                fullWidth
                label="Owner Name"
                name="ownerName"
                value={formData.ownerName}
                onChange={handleChange}
                required
                size="small"
              />

              <TextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
                size="small"
              />

              <TextField
                fullWidth
                label="Phone Number"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                required
                size="small"
                inputProps={{ maxLength: 10 }}
              />

              <TextField
                fullWidth
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                multiline
                rows={3}
                size="small"
              />

              <TextField
                fullWidth
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                required
                size="small"
              />

              <TextField
                fullWidth
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                required
                size="small"
              />

              <TextField
                fullWidth
                label="Academy Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                multiline
                rows={4}
                size="small"
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                className="academy-register-button"
              >
                Register Academy
              </Button>

            </Box>

            <Typography className="academy-login-link">
              Already registered?{" "}
              <Link to="/login">Login here</Link>
            </Typography>

          </Box>
        </Box>

      </Box>
    </Box>
  );
};

export default AcademyRegister;