
import React from "react";
import { Box, Typography, Button } from "@mui/material";

const DanceStylesSection = () => {
  return (
    <Box
      component="section"
      className="home-showcase"
      id="dance-styles"
      aria-labelledby="dance-styles-heading"
    >
      <Typography
        variant="h2"
        component="h2"
        id="dance-styles-heading"
        sx={{
          fontSize: { xs: "24px", sm: "28px", md: "32px" },
          fontWeight: 700,
          color: "var(--purple-primary)",
          fontFamily: "var(--font-serif)",
        }}
      >
        Find a Dance Style You Love
      </Typography>


      <Box className="home-preview-grid">

        {/* Bharatanatyam */}
        <Box component="article" className="home-preview-card">
          <Box
            component="img"
            src="/assets/Dance/Bharatanatyam.jpg"
            alt="Bharatanatyam dancer performing a traditional pose"
            width="700"
            height="400"
          />

          <Box className="home-preview-card-content">
            <Typography component="h3">
              Bharatanatyam
            </Typography>

            <Typography component="p">
              A classical dance known for expressive storytelling,
              precise footwork, and sculptural poses.
            </Typography>
          </Box>
        </Box>

        {/* Kathak */}
        <Box component="article" className="home-preview-card">
          <Box
            component="img"
            src="/assets/Dance/Kathak.jpg"
            alt="Kathak dancer performing rhythmic footwork"
            width="700"
            height="400"
          />

          <Box className="home-preview-card-content">
            <Typography component="h3">
              Kathak
            </Typography>

            <Typography component="p">
              Explore intricate spins, rhythmic footwork, and
              expressive stories from North Indian tradition.
            </Typography>
          </Box>
        </Box>

        {/* Contemporary */}
        <Box component="article" className="home-preview-card">
          <Box
            component="img"
            src="/assets/Dance/contemporary dance.jpg"
            alt="Contemporary dancer moving across a studio"
            width="700"
            height="400"
          />

          <Box className="home-preview-card-content">
            <Typography component="h3">
              Contemporary
            </Typography>

            <Typography component="p">
              A creative form that blends techniques and uses
              movement to explore ideas and emotion.
            </Typography>
          </Box>
        </Box>

      </Box>
      <Typography component="p">
        Every dance style tells a different story. From the grace of
        Bharatanatyam and the elegance of Kathak to the energy of
        Hip-Hop, the creativity of Contemporary, and the rhythm of
        Bollywood, discover a world of dance styles waiting to be
        explored. Learn about different dance forms, find academies
        that teach them, and choose a style that matches your
        interests, personality, and passion.
      </Typography>
      <Button
  component="a"
  href="/dance-styles"
  variant="contained"
  className="home-section-cta"
>
  Explore All Dance Styles
</Button>

    </Box>
  );
};

export default DanceStylesSection;
