
import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import {
  Add,
  AutoAwesome,
  Groups,
  School,
  MusicNote,
  ArrowForward,
} from "@mui/icons-material";

import AcademyNavbar from "../../Components/AcademyNavbar";
import AcademyFooter from "../../Components/AcademyFooter";
import "../../Assets/Css/AcademyCss/DanceStyles.css";

const defaultStyles = [
  {
    id: 1,
    styleName: "Kathak",
    instructor: "Meera Sharma",
    level: "Beginner",
    description:
      "Discover graceful spins, rhythmic footwork, expressive gestures, and the beautiful storytelling tradition of Kathak.",
    image: "/assets/Dance/Kathak.jpg",
  },
  {
    id: 2,
    styleName: "Bharatanatyam",
    instructor: "Ananya Rao",
    level: "Intermediate",
    description:
      "Explore traditional movements, expressive storytelling, intricate hand gestures, and classical Indian dance techniques.",
    image: "/assets/Academy/Claasical dance.png",
  },
  {
    id: 3,
    styleName: "Bollywood",
    instructor: "Nisha Kapoor",
    level: "Beginner",
    description:
      "Experience energetic choreography, expressive movements, and exciting dance routines inspired by Indian cinema.",
    image: "/assets/Dance/Bollywood.jpg",
  },
];

const getSavedStyles = () => {
  try {
    const savedStyles = JSON.parse(
      localStorage.getItem("academyDanceStyles")
    );

    return Array.isArray(savedStyles) ? savedStyles : [];
  } catch {
    return [];
  }
};

const getStyleImage = (styleName) => {
  const name = styleName.toLowerCase();

  if (name.includes("kathak")) {
    return "/assets/Dance/Kathak.jpg";
  }

  if (name.includes("bharatanatyam") || name.includes("classical")) {
    return "/assets/Academy/Claasical dance.png";
  }

  if (name.includes("hip")) {
    return "/assets/Dance/Hip-Hop.jpg";
  }

  if (name.includes("contemporary")) {
    return "/assets/Dance/contemporary dance.jpg";
  }

  return "https://images.pexels.com/photos/28518033/pexels-photo-28518033.jpeg";
};

const AcademyDanceStyles = () => {
  const [danceStyles, setDanceStyles] = useState(() => [
    ...defaultStyles,
    ...getSavedStyles(),
  ]);

  const [formData, setFormData] = useState({
    styleName: "",
    instructor: "",
    level: "",
    description: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const instructorCount = new Set(
    danceStyles.map((style) => style.instructor.trim().toLowerCase())
  ).size;

  const levelCount = new Set(
    danceStyles.map((style) => style.level)
  ).size;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setSuccessMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newStyle = {
      id: Date.now(),
      styleName: formData.styleName.trim(),
      instructor: formData.instructor.trim(),
      level: formData.level,
      description: formData.description.trim(),
    };

    if (
      !newStyle.styleName ||
      !newStyle.instructor ||
      !newStyle.level
    ) {
      return;
    }

    const savedStyles = getSavedStyles();
    const updatedSavedStyles = [...savedStyles, newStyle];

    try {
      localStorage.setItem(
        "academyDanceStyles",
        JSON.stringify(updatedSavedStyles)
      );

      setDanceStyles((previousStyles) => [
        ...previousStyles,
        newStyle,
      ]);

      setFormData({
        styleName: "",
        instructor: "",
        level: "",
        description: "",
      });

      setSuccessMessage("Dance style added successfully!");
    } catch {
      setSuccessMessage(
        "Unable to save the dance style. Please try again."
      );
    }
  };

  return (
    <Box className="academy-dance-styles-page">
      <AcademyNavbar />

      <Box component="main" className="academy-dance-styles-main">

        {/* HERO SECTION */}
        <Box className="academy-dance-premium-hero">
          <Box className="academy-dance-premium-hero-content">
            <Chip
              icon={<AutoAwesome />}
              label="YOUR ACADEMY • YOUR ART"
              className="academy-dance-premium-chip"
            />

            <Typography
              variant="h3"
              className="academy-dance-premium-title"
            >
              Where Every Dance
              <br />
              Style Finds Its Stage.
            </Typography>

            <Typography className="academy-dance-premium-description">
              Celebrate movement, nurture talent, and bring your
              academy's dance programs together in one place.
            </Typography>

            <Button
              className="academy-dance-premium-button"
              variant="contained"
              endIcon={<ArrowForward />}
              onClick={() =>
                document
                  .getElementById("academy-add-style")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore New Styles
            </Button>
          </Box>

          <Box className="academy-dance-premium-hero-image">
            <img
              src="https://images.pexels.com/photos/28518033/pexels-photo-28518033.jpeg"
              alt="Indian classical dance performance"
            />
          </Box>

          <Box className="academy-dance-hero-decoration">
            <MusicNote />
          </Box>
        </Box>

        {/* WELCOME HEADING */}
        <Box className="academy-dance-welcome">
          <Box>
            <Typography className="academy-dance-eyebrow">
              THE ART OF MOVEMENT
            </Typography>

            <Typography
              variant="h4"
              className="academy-dance-section-title"
            >
              Your Dance Collection
            </Typography>

            <Typography className="academy-dance-section-description">
              Manage your dance programs and inspire students through
              every style you teach.
            </Typography>
          </Box>
        </Box>

        {/* STATISTICS */}
        <Box className="academy-dance-stats">
          <Paper className="academy-dance-stat-card" elevation={0}>
            <Box className="academy-dance-stat-icon">
              <MusicNote />
            </Box>
            <Box>
              <Typography className="academy-dance-stat-number">
                {danceStyles.length}
              </Typography>
              <Typography className="academy-dance-stat-label">
                Dance Styles
              </Typography>
            </Box>
          </Paper>

          <Paper className="academy-dance-stat-card" elevation={0}>
            <Box className="academy-dance-stat-icon">
              <Groups />
            </Box>
            <Box>
              <Typography className="academy-dance-stat-number">
                {instructorCount}
              </Typography>
              <Typography className="academy-dance-stat-label">
                Instructors
              </Typography>
            </Box>
          </Paper>

          <Paper className="academy-dance-stat-card" elevation={0}>
            <Box className="academy-dance-stat-icon">
              <School />
            </Box>
            <Box>
              <Typography className="academy-dance-stat-number">
                {levelCount}
              </Typography>
              <Typography className="academy-dance-stat-label">
                Learning Levels
              </Typography>
            </Box>
          </Paper>
        </Box>

        {/* DANCE STYLE CARDS */}
        <Box className="academy-dance-collection-heading">
          <Box>
            <Typography
              variant="h5"
              className="academy-dance-collection-title"
            >
              Explore Your Styles
            </Typography>

            <Typography className="academy-dance-collection-subtitle">
              A collection of traditions, techniques, and creativity.
            </Typography>
          </Box>
        </Box>

        <Box className="academy-dance-collection-grid">
          {danceStyles.map((style, index) => (
            <Paper
              key={style.id}
              elevation={0}
              className="academy-dance-premium-card"
            >
              <Box className="academy-dance-card-image">
                <img
                  src={style.image || getStyleImage(style.styleName)}
                  alt={`${style.styleName} dance`}
                  onError={(event) => {
                    event.currentTarget.src = getStyleImage(
                      style.styleName
                    );
                  }}
                />

                <Chip
                  label={style.level}
                  className={`academy-dance-premium-level academy-dance-premium-level-${style.level.toLowerCase()}`}
                />

                <Box className="academy-dance-card-number">
                  {String(index + 1).padStart(2, "0")}
                </Box>
              </Box>

              <Box className="academy-dance-card-content">
                <Typography className="academy-dance-card-category">
                  DANCE PROGRAM
                </Typography>

                <Typography className="academy-dance-card-title">
                  {style.styleName}
                </Typography>

                <Typography className="academy-dance-card-instructor">
                  Instructor: {style.instructor}
                </Typography>

                <Typography className="academy-dance-card-description">
                  {style.description ||
                    "Explore this dance program and develop your skills with expert guidance."}
                </Typography>

                <Box className="academy-dance-card-footer">
                  <Typography className="academy-dance-card-footer-text">
                    {style.level} Level
                  </Typography>

                  <ArrowForward className="academy-dance-card-arrow" />
                </Box>
              </Box>
            </Paper>
          ))}
        </Box>

        {/* ADD NEW STYLE SECTION */}
        <Box
          className="academy-add-style-section"
          id="academy-add-style"
        >
          <Box className="academy-add-style-intro">
            <Box className="academy-add-style-icon">
              <Add />
            </Box>

            <Typography className="academy-add-style-eyebrow">
              GROW YOUR ACADEMY
            </Typography>

            <Typography
              variant="h4"
              className="academy-add-style-title"
            >
              Introduce a New Dance Style
            </Typography>

            <Typography className="academy-add-style-description">
              Add another beautiful form of movement to your academy's
              collection. Share your knowledge and give students more
              opportunities to learn.
            </Typography>
          </Box>

          <Paper
            elevation={0}
            className="academy-add-style-form-card"
          >
            <Typography className="academy-add-style-form-heading">
              Dance Program Details
            </Typography>

            <Typography className="academy-add-style-form-subheading">
              Complete the information below.
            </Typography>

            {successMessage && (
              <Alert
                severity={
                  successMessage.includes("successfully")
                    ? "success"
                    : "error"
                }
                className="academy-dance-styles-alert"
              >
                {successMessage}
              </Alert>
            )}

            <Box
              component="form"
              onSubmit={handleSubmit}
              className="academy-dance-premium-form"
            >
              <TextField
                fullWidth
                label="Dance style name"
                name="styleName"
                value={formData.styleName}
                onChange={handleChange}
                placeholder="e.g. Kathak"
                required
              />

              <TextField
                fullWidth
                label="Instructor name"
                name="instructor"
                value={formData.instructor}
                onChange={handleChange}
                placeholder="Enter instructor's name"
                required
              />

              <TextField
                fullWidth
                select
                label="Class level"
                name="level"
                value={formData.level}
                onChange={handleChange}
                required
              >
                <MenuItem value="Beginner">Beginner</MenuItem>
                <MenuItem value="Intermediate">Intermediate</MenuItem>
                <MenuItem value="Advanced">Advanced</MenuItem>
              </TextField>

              <TextField
                fullWidth
                multiline
                rows={4}
                label="Class description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe what students will learn..."
              />

              <Button
                type="submit"
                variant="contained"
                startIcon={<Add />}
                className="academy-add-style-submit"
              >
                Add Dance Style
              </Button>
            </Box>
          </Paper>
        </Box>
      </Box>

      <AcademyFooter />
    </Box>
  );
};

export default AcademyDanceStyles;
