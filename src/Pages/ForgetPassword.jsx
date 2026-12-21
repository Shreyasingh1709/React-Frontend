
import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

import Navbar from "../Components/Navbar";
import "../Assets/Css/ForgetPassword.css";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    // Demo functionality: no reset email is sent.
    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <Box component="main" className="forgot-page">
        <Box className="forgot-layout">

          {/* LEFT IMAGE SECTION */}

          <Box className="forgot-image">
            <Box className="forgot-image-overlay">
              <Typography
                variant="h3"
                className="forgot-image-heading"
              >
                Discover Your Rhythm
              </Typography>

              <Typography className="forgot-image-description">
                Every step tells a story. Begin your dance journey
                with Taalora and let your passion move you.
              </Typography>
            </Box>
          </Box>

          {/* RIGHT CONTENT SECTION */}

          <Box className="forgot-content">
            <Box className="forgot-content-inner">

              {/* PAGE HEADER */}

              <Box className="page-header">
                <Typography
                  variant="h1"
                  component="h1"
                  className="forgot-title"
                >
                  Forgot your password?
                </Typography>

                <Typography
                  component="p"
                  className="page-lead"
                >
                  Demo only: no reset email is sent.
                  Submitting your email returns you to login.
                </Typography>
              </Box>

              {/* FORGOT PASSWORD FORM */}

              <Box
                component="form"
                className="forgot-form"
                onSubmit={handleSubmit}
              >
                <TextField
                  className="forgot-field"
                  fullWidth
                  id="email"
                  name="email"
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  autoComplete="email"
                  required
                />

                {/* FORM ACTIONS */}

                <Box className="form-actions">
                  <Button
                    type="submit"
                    variant="contained"
                    className="forgot-submit"
                  >
                    Send reset instructions
                  </Button>

                  <Button
                    component={Link}
                    to="/login"
                    variant="outlined"
                    className="forgot-back"
                  >
                    Back to login
                  </Button>
                </Box>
              </Box>

            </Box>
          </Box>

        </Box>
      </Box>
    </>
  );
}
