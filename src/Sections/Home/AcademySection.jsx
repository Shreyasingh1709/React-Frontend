
import React from "react";
import { Box, Typography, Button } from "@mui/material";

const AcademySection = () => {
  return (
    <Box
      component="section"
      className="academy"
      id="academies"
    >
      <Box
        component="img"
        src="/assets/Home/Explore academy.jpeg"
        alt="Explore Dance Academy"
        sx={{
          width: "100%",
          maxWidth: "420px",
          height: "auto",
          aspectRatio: "4 / 3",
          objectFit: "cover"
        }}
      />

      <Box className="academy-content">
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
      Find Your Dance Academy
    </Typography>

        <Typography component="p">
          Your dance journey begins with the right academy. Explore a
          growing network of participating dance academies, discover
          their specialities, compare teaching styles, and find
          locations that suit your preferences. Whether you're a
          beginner taking your first steps or an experienced dancer
          looking to refine your skills, Taalora helps you find the
          perfect place to learn, grow, and express yourself through
          dance.
        </Typography>

        <Button
          component="a"
          href="/academies"
          className="academies_btn"
          variant="contained"
        >
          Browse Sample Academies
        </Button>
      </Box>
    </Box>
  );
};

export default AcademySection;
