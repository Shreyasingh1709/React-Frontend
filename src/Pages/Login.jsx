import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

import "../Assets/Css/Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");

  const validateEmail = (value) => {
    const emailRegex =
      /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    return emailRegex.test(value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setEmailError("");

    const loginType = event.nativeEvent.submitter?.value;

    if (loginType === "student") {
      navigate("/student/dashboard");
    } else if (loginType === "academy") {
      navigate("/academy/dashboard");
    }
  };

  return (
    <Box component="main" className="login-page">
      <Box className="login-layout">

        {/* LEFT IMAGE SECTION */}

        <Box className="login-image">
          <Box className="login-image-overlay">
            <Typography
              variant="h3"
              className="login-image-heading"
            >
              Discover Your Rhythm
            </Typography>

            <Typography className="login-image-description">
              Every step tells a story. Begin your dance journey
              with Taalora and let your passion move you.
            </Typography>
          </Box>
        </Box>

        {/* RIGHT LOGIN SECTION */}

        <Box className="login-content">
          <Box className="login-content-inner">

            {/* PAGE HEADER */}

            <Box className="page-header">
              <Typography
                variant="h4"
                className="login-title"
              >
                Login
              </Typography>

              <Typography className="page-lead">
                Welcome back to Taalora! Login to continue
                your dance journey.
              </Typography>
            </Box>

            {/* LOGIN FORM */}

            <Box
              component="form"
              className="login-form"
              onSubmit={handleSubmit}
            >
              <TextField
                className="login-field"
                label="Email Address"
                type="email"
                fullWidth
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setEmailError("");
                }}
                error={Boolean(emailError)}
                helperText={emailError}
              />

              <TextField
                className="login-field"
                label="Password"
                type="password"
                fullWidth
                required
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
              />

              <Typography className="forgot-password">
                <Link to="/forget-password">
                  Forgot Password?
                </Link>
              </Typography>

              {/* LOGIN BUTTONS */}

              <Box className="form-actions">
                <Button
                  type="submit"
                  value="student"
                  variant="contained"
                  className="login-button"
                >
                  Student Login
                </Button>

                <Button
                  type="submit"
                  value="academy"
                  variant="contained"
                  className="login-button"
                >
                  Academy Login
                </Button>
              </Box>
            </Box>

            {/* REGISTRATION AND POLICY LINKS */}

            <Box className="login-card">
              <Typography>
                New Student?{" "}
                <Link to="/student/register">
                  Register Here
                </Link>
              </Typography>

              <Typography>
                Academy Owner?{" "}
                <Link to="/academy/register">
                  Register Your Academy
                </Link>
              </Typography>

              <Typography>
                By continuing, you agree to our{" "}
                <Link to="/terms-and-conditions">
                  Terms and Conditions
                </Link>{" "}
                and{" "}
                <Link to="/privacy-policy">
                  Privacy Policy
                </Link>.
              </Typography>
            </Box>

          </Box>
        </Box>

      </Box>
    </Box>
  );
}

export default Login;