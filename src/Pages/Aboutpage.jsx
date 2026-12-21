
import React from "react";
import { Box, Typography, Button } from "@mui/material";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "../Assets/Css/About.css";

const About = () => {
  return (
    <>
      <Navbar />

      <Box component="main" className="about-page">

        {/* HERO SECTION */}
        <Box component="section" className="hero-section purple-hero">
          <Typography
            variant="h1"
            component="h1"
            className="about-hero-title"
          >
            Where Passion Meets Rhythm
          </Typography>

          <Typography component="p" className="hero-subtitle">
            One platform, Two communities, A shared passion for dance.
          </Typography>

          <Box className="hero-image">
            <Box
              component="img"
              src="/assets/About/About banner.jpeg"
              alt="Bharatanatyam dancer performing"
              width="1200"
              height="700"
            />
          </Box>
        </Box>

        {/* OUR STORY */}
        <Box component="section" className="our-story-section">
          <Typography variant="h2" component="h2">
            OUR STORY
          </Typography>

          <Box className="story-content">
            <Box className="story-image">
              <Box
                component="img"
                src="/assets/About/about our story.jpeg"
                alt="Students learning and practising dance"
              />
            </Box>

            <Box className="story-text">
              <Typography component="p">
                We envisioned Taalora as one connected space where learners
                can discover academies, explore dance styles, connect with
                instructors, and book classes.
              </Typography>

              <Typography component="p">
                At the same time, dance academies can manage their students,
                applications, appointments, and payments with ease.
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* MISSION AND VISION */}
        <Box component="section" className="mission-vision-section">
          <Typography variant="h2" component="h2">
            OUR MISSION &amp; VISION
          </Typography>

          <Box className="mission-vision-cards">
            <Box className="mission-card">
              <Typography variant="h3" component="h3">
                OUR MISSION
              </Typography>

              <Typography component="p">
                To make dance more accessible for everyone while simplifying
                the way dance academies manage their daily activities.
              </Typography>
            </Box>

            <Box className="vision-card">
              <Typography variant="h3" component="h3">
                OUR VISION
              </Typography>

              <Typography component="p">
                To create a connected dance community where every learner
                finds an opportunity to grow and every academy has the tools
                to flourish.
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* WHAT MAKES TAALORA SPECIAL */}
        <Box component="section" className="taalora-special-section">
          <Typography variant="h2" component="h2">
            WHAT MAKES TAALORA SPECIAL?
          </Typography>

          <Box className="special-cards-row special-cards-row-one">
            <Box className="special-card dancers-card">
              <Typography variant="h3" component="h3">
                For Dancers
              </Typography>

              <Typography component="p">
                Discover academies, instructors and dance styles.
              </Typography>
            </Box>

            <Box className="special-card academies-card">
              <Typography variant="h3" component="h3">
                For Academies
              </Typography>

              <Typography component="p">
                Manage students, applications and payments.
              </Typography>
            </Box>
          </Box>

          <Box className="special-cards-row special-cards-row-two">
            <Box className="special-card bookings-card">
              <Typography variant="h3" component="h3">
                Easy Bookings
              </Typography>

              <Typography component="p">
                Explore classes and request appointments.
              </Typography>
            </Box>

            <Box className="special-card payments-card">
              <Typography variant="h3" component="h3">
                Simpler Payments
              </Typography>

              <Typography component="p">
                Keep payment records organised.
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* CLOSING SECTION */}
        <Box component="section" className="closing-section dark-purple-section">
          <Typography variant="h2" component="h2">
            Let's Make Dance More Connected
          </Typography>

          <Typography component="p">
            Whether you want to learn dance or manage an academy, your
            journey starts here.
          </Typography>

          <Button
            component="a"
            href="/login"
            className="button-link"
          >
            Get Started
          </Button>
        </Box>

      </Box>

      <Footer />
    </>
  );
};

export default About;
