
import React, { useMemo, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";

import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";

import "../../Assets/Css/StudentCss/Academies.css";

const academies = [
  {
    id: "nritya-kala",
    name: "Nritya Kala Academy",
    location: "Jaipur, Rajasthan",
    styles: "Kathak, Bharatanatyam",
    description:
      "Learn Indian classical dance in small, supportive classes led by experienced instructors.",
    image: "/assets/Academy/Kathak.jpg",
    alt: "Students learning classical dance at Nritya Kala Academy",
    detailsLink: "/student/academy-details#nritya-kala",
  },
  {
    id: "rhythm-roots",
    name: "Rhythm Roots Dance Studio",
    location: "Pune, Maharashtra",
    styles: "Hip-Hop, Contemporary, Bollywood",
    description:
      "Build confidence and musicality through energetic classes for beginners and experienced dancers.",
    image: "/assets/Academy/group practicing contemporary dance.jpg",
    alt: "A group practicing contemporary dance at Rhythm Roots Dance Studio",
    detailsLink: "/student/academy-details#rhythm-roots",
  },
  {
    id: "lasya-centre",
    name: "Lasya Dance Centre",
    location: "Chennai, Tamil Nadu",
    styles: "Bharatanatyam, Kuchipudi",
    description:
      "Study expressive classical dance, technique, rhythm, and stage presentation.",
    image: "/assets/Academy/Claasical dance.png",
    alt: "Classical dance practice at Lasya Dance Centre",
    detailsLink: "/student/academy-details#lasya-centre",
  },
];

function Academy() {
  const [searchValue, setSearchValue] = useState("");

  const filteredAcademies = useMemo(() => {
    const search = searchValue.toLowerCase().trim();

    if (!search) return academies;

    return academies.filter((academy) => {
      const searchableText = [
        academy.name,
        academy.location,
        academy.styles,
        academy.description,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(search);
    });
  }, [searchValue]);

  const handleSearch = (event) => {
    event.preventDefault();
  };

  return (
    <div className="link-button-page academy-page">
      <StudentNavbar />

      <main className="academies-main">
        {/* Page Header */}

        <div className="page-header">
          <Typography component="h1">
            Browse Dance Academies
          </Typography>

          <p className="page-lead">
            Explore participating academies, compare locations and
            dance styles, and view a sample profile.
          </p>
        </div>

        {/* Search Form */}

        <Box
          component="form"
          className="academy-search-bar"
          onSubmit={handleSearch}
        >
          <div className="academy-search-field">
            <label htmlFor="academy-search">
              Search by academy, location, or dance style:
            </label>

            <TextField
              id="academy-search"
              type="search"
              fullWidth
              size="small"
              placeholder="For example, Jaipur or Kathak"
              value={searchValue}
              onChange={(event) =>
                setSearchValue(event.target.value)
              }
            />
          </div>

          <Button
            type="submit"
            variant="contained"
          >
            Search
          </Button>
        </Box>

        {/* Academy Results */}

        <Typography
          component="h2"
          className="academy-results-heading"
          id="academy-results"
        >
          Participating Academies
        </Typography>

        <div className="card-grid" id="academyList">
          {filteredAcademies.map((academy) => (
            <section
              className="academy-card"
              id={academy.id}
              key={academy.id}
            >
              <img
                src={academy.image}
                alt={academy.alt}
                loading="lazy"
              />

              <div className="card-body">
                <h2>{academy.name}</h2>

                <p className="card-meta">
                  {academy.location}
                </p>

                <p>
                  <strong>Dance styles:</strong>{" "}
                  {academy.styles}
                </p>

                <p>{academy.description}</p>

                <div className="page-actions">
                  <Link
                    className="button-link"
                    to={academy.detailsLink}
                  >
                    View Academy Details
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* No Search Results */}

        {filteredAcademies.length === 0 && (
          <p className="academy-no-results">
            No academies found. Try searching for another name,
            location, or dance style.
          </p>
        )}
      </main>

      <StudentFooter />
    </div>
  );
}

export default Academy;
