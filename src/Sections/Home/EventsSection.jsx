
import React from "react";
import { Box, Typography, Button } from "@mui/material";

const EventsSection = () => {
  return (
    <Box
      component="section"
      className="home-showcase"
      id="events"
      aria-labelledby="events-heading"
    >
      <Typography
        variant="h2"
        component="h2"
        id="events-heading"
        sx={{
          fontSize: { xs: "24px", sm: "28px", md: "32px" },
          fontWeight: 700,
          color: "var(--purple-primary)",
          fontFamily: "var(--font-serif)",
        }}
      >
        Dance, Perform, and Connect
      </Typography>

      <Typography component="p">
        Dance is more than learning steps—it's about sharing
        experiences, celebrating talent, and building connections.
        Stay connected with the wider dance community through academy
        events, student showcases, workshops, performances,
        competitions, and cultural celebrations. Discover opportunities
        to participate, showcase your abilities, learn from others,
        and celebrate the creativity and diversity of dance.
      </Typography>

      <Box className="home-preview-grid">

        {/* Event 1 */}
        <Box component="article" className="home-preview-card">
          <Box
            component="img"
            src="/assets/Dance/classic event.jpg"
            alt="Classical dance performers presenting a stage showcase"
            width="700"
            height="400"
          />

          <Box className="home-preview-card-content">
            <Typography component="h3">
              Stories in Rhythm
            </Typography>

            <Typography component="p">
              <strong>17 January 2027 · Jaipur</strong>
            </Typography>

            <Typography component="p">
              An evening of Kathak storytelling and live rhythm
              featuring students and instructors.
            </Typography>
          </Box>
        </Box>

        {/* Event 2 */}
        <Box component="article" className="home-preview-card">
          <Box
            component="img"
            src="/assets/Dance/Dance teams competing in a stage showcase.jpg"
            alt="Dance teams competing in a stage showcase"
            width="700"
            height="400"
          />

          <Box className="home-preview-card-content">
            <Typography component="h3">
              Rhythm and Motion Challenge
            </Typography>

            <Typography component="p">
              <strong>6 March 2027 · Pune</strong>
            </Typography>

            <Typography component="p">
              A friendly team competition for hip-hop, Bollywood,
              and contemporary dance groups.
            </Typography>
          </Box>
        </Box>

      </Box>

      <Button
                component="a"
                href="/events"
                variant="contained"
                className="hero-section-cta"
              >
                Explore All Events
              </Button>

    </Box>
  );
};

export default EventsSection;
