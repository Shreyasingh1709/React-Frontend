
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
import "../../Assets/Css/StudentCss/EditProfile.css";

function EditProfile() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "Female",
    location: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    phone: "",
  });

  useEffect(() => {
    try {
      const savedProfile = JSON.parse(
        localStorage.getItem("studentDetails") || "{}"
      );

      setFormData({
        name: savedProfile.name || "",
        email: savedProfile.email || "",
        phone: savedProfile.phone || "",
        dateOfBirth: savedProfile.dateOfBirth || "",
        gender: savedProfile.gender || "Female",
        location: savedProfile.location || "",
      });
    } catch (error) {
      console.error("Unable to load student profile:", error);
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

  const validateForm = () => {
    const newErrors = {
      email: "",
      phone: "",
    };

    const emailPattern =
      /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const phonePattern = /^[6-9][0-9]{9}$/;

    if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!phonePattern.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid 10-digit phone number.";
    }

    setErrors(newErrors);

    return !newErrors.email && !newErrors.phone;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    let existingDetails = {};

    try {
      existingDetails = JSON.parse(
        localStorage.getItem("studentDetails") || "{}"
      );
    } catch (error) {
      console.error("Unable to read saved profile:", error);
    }

    const updatedProfile = {
      ...existingDetails,
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
    };

    localStorage.setItem(
      "studentDetails",
      JSON.stringify(updatedProfile)
    );

    

    navigate("/student/profile");
  };

  return (
    <div className="student-profile-page">
      <StudentNavbar />

      <main className="student-profile-main">
        <Box className="page-header">
          <Typography component="h1" variant="h4">
            Edit Profile
          </Typography>

          <Typography className="page-lead">
            Update your personal details and contact information.
          </Typography>
        </Box>

        <Box
          component="form"
          onSubmit={handleSubmit}
          className="student-profile-form"
        >
          {/* Name */}
          <TextField
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            required
            fullWidth
          />

          {/* Email */}
          <TextField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            error={Boolean(errors.email)}
            helperText={errors.email}
            required
            fullWidth
          />

          {/* Phone */}
          <TextField
            label="Phone number"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            autoComplete="tel"
            error={Boolean(errors.phone)}
            helperText={errors.phone}
            required
            fullWidth
          />

          {/* Date of Birth */}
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

          {/* Gender */}
          <TextField
            select
            label="Gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            fullWidth
          >
            <MenuItem value="Female">Female</MenuItem>
            <MenuItem value="Male">Male</MenuItem>
            <MenuItem value="Non-binary">Non-binary</MenuItem>
            <MenuItem value="Prefer not to say">
              Prefer not to say
            </MenuItem>
          </TextField>

          {/* Location */}
          <TextField
            label="Location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            fullWidth
          />

          {/* Buttons */}
          <Box className="profile-form-actions">
            <Button
              type="submit"
              variant="contained"
              className="profile-save-button"
            >
              Save Profile
            </Button>

            <Button
              component={Link}
              to="/student/profile"
              variant="outlined"
              className="profile-cancel-button"
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </main>

      <StudentFooter />
    </div>
  );
}

export default EditProfile;
