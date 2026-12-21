
import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";
import "../../Assets/Css/StudentCss/DanceStyles.css";

const danceStyles = [
  {
    title: "Bharatanatyam",
    description:
      "A classical dance from Tamil Nadu known for expressive storytelling, precise footwork, and sculptural poses.",
    image: "/assets/Dance/Bharatanatyam.jpg",
    alt: "Bharatanatyam dancer performing a traditional pose",
    academyLink: "/student/academies#nritya-kala",
  },
  {
    title: "Kathak",
    description:
      "A North Indian classical form celebrated for intricate spins, rhythmic footwork, and expressive stories.",
    image: "/assets/Dance/Kathak.jpg",
    alt: "Kathak dancer performing rhythmic footwork",
    academyLink: "/student/academies#nritya-kala",
  },
  {
    title: "Contemporary",
    description:
      "A creative dance form that blends techniques and uses movement to explore ideas and emotion.",
    image: "/assets/Dance/contemporary dance.jpg",
    alt: "Contemporary dancer moving across a studio",
    academyLink: "/student/academies#rhythm-roots",
  },
  {
    title: "Hip-Hop and Bollywood",
    description:
      "Energetic styles that bring together rhythm, dynamic movement, and personal expression.",
    image: "/assets/Dance/Hip-Hop.jpg",
    alt: "Hip-hop dancers practicing a group routine",
    academyLink: "/student/academies#rhythm-roots",
  },
];

function DanceStyle() {
  return (
    <div className="student-dance-styles-page">
      <StudentNavbar />

      <main className="dance-styles-main">
        <Box className="page-header">
          <Typography component="h1" variant="h4">
            Explore Dance Styles
          </Typography>

          <Typography className="page-lead">
            Choose a style that interests you, then find an academy offering
            classes.
          </Typography>
        </Box>

        <Box className="dance-styles-grid">
          {danceStyles.map((style) => (
            <Box className="dance-style-card" key={style.title}>
              <img
                src={style.image}
                alt={style.alt}
                className="dance-style-image"
              />

              <Box className="dance-style-card-body">
                <Typography component="h2" variant="h5">
                  {style.title}
                </Typography>

                <Typography className="dance-style-description">
                  {style.description}
                </Typography>

                <Box className="dance-style-actions">
                  <Button
                    component={Link}
                    to={style.academyLink}
                    variant="contained"
                    className="dance-style-button"
                  >
                    Find a class
                  </Button>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </main>

      <StudentFooter />
    </div>
  );
}

export default DanceStyle;
