
import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  FormControl,
  FormHelperText,
} from "@mui/material";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "../Assets/Css/QuickEnquiry.css";

const QuickEnquiry = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [emailError, setEmailError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const validateEmail = (emailValue) => {
    const emailPattern =
      /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailPattern.test(emailValue)) {
      setEmailError("Please enter a valid email address.");
      return false;
    }

    setEmailError("");
    return true;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setSuccessMessage("");

    if (name === "email") {
      setEmailError("");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateEmail(formData.email)) {
      return;
    }

    setSuccessMessage(
      `Thank you, ${formData.name}! Your enquiry has been received. We appreciate you contacting Taalora.`
    );

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <>
      <Navbar />

      <Box component="main" className="quick-enquiry-page">

        <Box className="page-header">
          <Typography
            variant="h1"
            component="h1"
            className="quick-enquiry-title"
          >
            Quick Enquiry
          </Typography>

          <Typography component="p" className="page-lead">
            Tell us what you need help with and we'll point you in the right direction.
          </Typography>

          <Typography component="p">
            Fill in the details below and we'll be happy to help.
          </Typography>
        </Box>

        <Box
          component="form"
          className="quick-enquiry-form"
          onSubmit={handleSubmit}
        >
          <FormControl fullWidth margin="normal">
            <TextField
              label="Your name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </FormControl>

          <FormControl fullWidth margin="normal" error={Boolean(emailError)}>
            <TextField
              label="Email address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
              error={Boolean(emailError)}
            />

            {emailError && (
              <FormHelperText>{emailError}</FormHelperText>
            )}
          </FormControl>

          <FormControl fullWidth margin="normal">
            <TextField
              label="Your question"
              name="message"
              value={formData.message}
              onChange={handleChange}
              multiline
              rows={5}
              required
            />
          </FormControl>

          <Button
            type="submit"
            variant="contained"
            className="quick-enquiry-submit"
          >
            Send Enquiry
          </Button>

          {successMessage && (
            <Typography
              component="p"
              role="status"
              className="quick-enquiry-success"
            >
              {successMessage}
            </Typography>
          )}
        </Box>

        <Typography component="p" className="quick-enquiry-footer-text">
          Looking for a quick answer? Visit our{" "}
          <a href="/faq">Frequently Asked Questions</a>.
        </Typography>

      </Box>

      <Footer />
    </>
  );
};

export default QuickEnquiry;
