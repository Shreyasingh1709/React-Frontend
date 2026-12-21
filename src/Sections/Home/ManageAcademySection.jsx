
import React from "react";
import { Box, Typography, Button } from "@mui/material";

const ManageAcademySection = () => {
  return (
    <Box component="section" className="manage">

      <Box className="manage-content">
        <Typography
          variant="h2"
          component="h2"
          sx={{
            fontSize: { xs: "24px", sm: "28px", md: "32px" },
            fontWeight: 700,
            color: "var(--purple-primary)",
            fontFamily: "var(--font-serif)",
          }}
        >
          Manage Your Academy Smarter
        </Typography>

        <Typography component="p">
          Spend less time managing operations and more time nurturing
          talent. Taalora brings essential academy management tools
          together in one convenient platform. Organise student
          records, manage admissions and applications, schedule
          classes, coordinate appointments, track attendance, manage
          payments, and keep important information accessible.
          Simplify everyday administration and create a smoother
          experience for academy owners, instructors, students, and
          parents.
        </Typography>

        <Button
                  component="a"
                  href="/login"
                  variant="contained"
                  className="hero-section-cta"
                >
                 Join Taalora
                </Button>
      </Box>

      <Box
        component="img"
        src="/assets/Home/Manage academy.jpeg"
        alt="Manage Dance Academy"
        width="350"
        height="300"
      />

    </Box>
  );
};

export default ManageAcademySection;
