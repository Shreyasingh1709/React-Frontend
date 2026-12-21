
import React from "react";
import { Box, Button } from "@mui/material";

const HeroSection = () => {
  return (
    <Box
      component="section"
      className="hero"
      id="home"
    >
      <Box className="hero-content">
        <Box
          component="img"
          src="/assets/Home/Hero banner.png"
          alt="Taalora Logo"
          sx={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
        />

        <Button
          component="a"
          href="/login"
          variant="contained"
          className="hero-cta"
        >
          Get Started
        </Button>
      </Box>
    </Box>
  );
};

export default HeroSection;
