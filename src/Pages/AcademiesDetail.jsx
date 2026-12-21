import React from "react";
import { Box, Typography, Button } from "@mui/material";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "../Assets/Css/AcademiesDetails.css";

 function AcademyDetails() {
    return (
        <>
            <Navbar />

            <Box className="academy-details-page">
                <Box component="main">
                    <Box component="section" className="academy-details-card">
                        <Typography
                            variant="h1"
                            component="h1"
                            className="academy-details-title"
                        >
                            Academy details are for students
                        </Typography>

                        <Typography
                            component="p"
                            className="academy-details-description"
                        >
                            Browse sample academies publicly. Sign in as a
                            student to view full academy profiles, class
                            schedules, and application options.
                        </Typography>

                        <Box className="page-actions">
                            <Button
                                component="a"
                                href="/login"
                                className="button-link"
                            >
                                Student Login
                            </Button>

                            <Button
                                component="a"
                                href="/academies#academy-results"
                                className="button-link button-secondary"
                            >
                                Back to Academies
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </Box>

            <Footer />
        </>
    );
}
export default AcademyDetails;