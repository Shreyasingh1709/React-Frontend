
import React from "react";
import { Box, Typography } from "@mui/material";

const HowItWorksSection = () => {
  return (
    <Box
      component="section"
      className="how-it-works"
      aria-labelledby="how-it-works-heading"
    >
      <Typography component="h2" id="how-it-works-heading">
        How It Works
      </Typography>

      <Box className="how-it-works-groups">

        {/* For Dancers */}
        <Box component="article" className="how-it-works-card">
          <Typography component="h3">
            For Dancers
          </Typography>

          <Box component="ol">
            <li>Explore academies and dance styles.</li>
            <li>Register as a student.</li>
            <li>
              Apply to an academy or request an appointment.
            </li>
          </Box>
        </Box>

        {/* For Academy Owners */}
        <Box component="article" className="how-it-works-card">
          <Typography component="h3">
            For Academy Owners
          </Typography>

          <Box component="ol">
            <li>Register your academy.</li>
            <li>
              Set up schedules and review student applications.
            </li>
            <li>
              Manage students, attendance, appointments, and payment
              records.
            </li>
          </Box>
        </Box>

      </Box>
    </Box>
  );
};

export default HowItWorksSection;
