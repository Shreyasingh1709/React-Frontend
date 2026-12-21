
import React from "react";
import { Box, Typography, Button } from "@mui/material";

const AboutSection = () => {
  return (
    <Box component="section" id="about" className="about-section">

      <Typography
        variant="h2"
        component="h2"
        className="about-title"
        sx={{
          fontSize: {
            xs: "24px",
            sm: "28px",
            md: "32px"
          },
          fontWeight: 700,
          color: "var(--purple-primary)",
          fontFamily: "var(--font-serif)"
        }}
      >
        About Taalora
      </Typography>

      <Box className="about-image">
        <Box
          component="img"
          src="/assets/Home/Home page about section image 1..jpeg"
          alt="About Taalora"
        />

        <Box
          component="img"
          src="/assets/Home/Home page about section image 2.jpeg"
          alt="About Taalora"
        />

        <Box
          component="img"
          src="/assets/Home/Home page about section image 3.jpeg"
          alt="About Taalora"
        />

        <Box
          component="img"
          src="/assets/Home/Home page about section image 4.jpeg"
          alt="About Taalora"
        />
      </Box>

      <Typography component="p">
        At Taalora, we bring dance academies and enthusiasts together
        through one seamless platform. From discovering dance classes
        to managing students, applications, appointments, and payments,
        we make every step easier.
      </Typography>

      <Button
        component="a"
        href="/about"
        className="KnowMore_btn"
        variant="contained"
      >
        Know More
      </Button>

    </Box>
  );
};

export default AboutSection;
