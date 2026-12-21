
import React, { useState } from "react";
import { Box, Typography, TextField, Button } from "@mui/material";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

export default function Academies() {
    const [searchInput, setSearchInput] = useState("");
    const [searchQuery, setSearchQuery] = useState("");

    const academies = [
        {
            id: 1,
            name: "Nritya Kala Academy",
            location: "Jaipur, Rajasthan",
            styles: "Kathak, Bharatanatyam",
            description:
                "Learn Indian classical dance in small, supportive classes led by experienced instructors.",
            image: "/assets/Academy/Kathak.jpg",
            alt: "Students learning classical dance at Nritya Kala Academy",
        },
        {
            id: 2,
            name: "Rhythm Roots Dance Studio",
            location: "Pune, Maharashtra",
            styles: "Hip-Hop, Contemporary, Bollywood",
            description:
                "Build confidence and musicality through energetic classes for beginners and experienced dancers.",
            image: "/assets/Academy/group practicing contemporary dance.jpg",
            alt: "A group practicing contemporary dance at Rhythm Roots Dance Studio",
        },
        {
            id: 3,
            name: "Lasya Dance Centre",
            location: "Chennai, Tamil Nadu",
            styles: "Bharatanatyam, Kuchipudi",
            description:
                "Study expressive classical dance, technique, rhythm, and stage presentation.",
            image: "/assets/Academy/Claasical dance.png",
            alt: "Classical dance practice at Lasya Dance Centre",
        },
    ];

    const handleSearch = (event) => {
        event.preventDefault();
        setSearchQuery(searchInput.trim().toLowerCase());
    };

    const filteredAcademies = academies.filter((academy) => {
        const academyDetails = `
            ${academy.name}
            ${academy.location}
            ${academy.styles}
            ${academy.description}
        `.toLowerCase();

        return academyDetails.includes(searchQuery);
    });

    return (
        <>
            <Navbar />

            <Box className="academy-page">
                <main>
                    {/* Page Header */}
                    <Box className="page-header">
                        <Typography
                            variant="h1"
                            component="h1"
                            className="page-title"
                        >
                            Find a Dance Academy
                        </Typography>

                        <Typography
                            component="p"
                            className="page-lead"
                        >
                            Explore welcoming studios and find classes that fit your interests.
                        </Typography>
                    </Box>

                    {/* Academy Search */}
                    <Box
                        component="form"
                        className="search-bar"
                        onSubmit={handleSearch}
                    >
                        <Box className="search-field">
                            <Typography
                                component="label"
                                htmlFor="academy-search"
                            >
                                Search by academy name, location, or dance style:
                            </Typography>

                            <TextField
                                id="academy-search"
                                type="search"
                                variant="outlined"
                                fullWidth
                                placeholder="For example, Jaipur or Kathak"
                                value={searchInput}
                                onChange={(event) =>
                                    setSearchInput(event.target.value)
                                }
                                className="academy-search-input"
                            />
                        </Box>

                        <Button
                            type="submit"
                            variant="contained"
                            className="academy-search-button"
                        >
                            Search
                        </Button>
                    </Box>

                    {/* Academy Results */}
                    <Typography
                        id="academy-results"
                        variant="h2"
                        component="h2"
                        className="academy-results-title"
                    >
                        Academy listings
                    </Typography>

                    <Box className="card-grid" id="academyList">
                        {filteredAcademies.length > 0 ? (
                            filteredAcademies.map((academy) => (
                                <Box
                                    component="section"
                                    className="academy-card"
                                    key={academy.id}
                                >
                                    <img
                                        src={academy.image}
                                        alt={academy.alt}
                                        width="700"
                                        height="400"
                                    />

                                    <Box className="card-body">
                                        <Typography
                                            variant="h2"
                                            component="h2"
                                            className="academy-card-title"
                                        >
                                            {academy.name}
                                        </Typography>

                                        <Typography
                                            component="p"
                                            className="card-meta"
                                        >
                                            {academy.location}
                                        </Typography>

                                        <Typography component="p">
                                            <strong>Dance styles:</strong>{" "}
                                            {academy.styles}
                                        </Typography>

                                        <Typography component="p">
                                            {academy.description}
                                        </Typography>

                                        <Box className="page-actions">
                                            <Button
                                                component="a"
                                                href="/login"
                                                className="button-link"
                                            >
                                                Log in to view details
                                            </Button>
                                        </Box>
                                    </Box>
                                </Box>
                            ))
                        ) : (
                            <Typography
                                component="p"
                                id="noResults"
                                className="no-results"
                            >
                                No academies found. Try searching for another
                                name, location, or dance style.
                            </Typography>
                        )}
                    </Box>
                </main>
            </Box>

            <Footer />
        </>
    );
}
