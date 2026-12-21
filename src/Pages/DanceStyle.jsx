
import React from "react";
import { Box, Typography, Button } from "@mui/material";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Assets/Css/DanceStyle.css";

const danceStyles = [
    {
        name: "Bharatanatyam",
        image: "/assets/Dance/Bharatanatyam.jpg",
        alt: "Bharatanatyam dancer performing a traditional pose",
        description:
            "A classical dance from Tamil Nadu known for expressive storytelling, precise footwork, and sculptural poses."
    },
    {
        name: "Kathak",
        image: "/assets/Dance/Kathak.jpg",
        alt: "Kathak dancer performing rhythmic footwork",
        description:
            "A North Indian classical form celebrated for intricate spins, rhythmic footwork, and expressive stories."
    },
    {
        name: "Kuchipudi",
        image: "/assets/Dance/Kuchipudi.jpg",
        alt: "Kuchipudi dancer performing on stage",
        description:
            "A lively classical dance from Andhra Pradesh that combines graceful movement, expressive acting, and rhythm."
    },
    {
        name: "Odissi",
        image: "/assets/Dance/Odissi dancer.jpg",
        alt: "Odissi dancer in a traditional pose",
        description:
            "An elegant classical form from Odisha, recognized for fluid movement and distinctive poses."
    },
    {
        name: "Mohiniyattam",
        image: "/assets/Dance/Mohiniyattam.jpg",
        alt: "Mohiniyattam dancer performing a graceful movement",
        description:
            "A graceful dance from Kerala featuring gentle swaying movements and expressive storytelling."
    },
    {
        name: "Hip-Hop",
        image: "/assets/Dance/Hip-Hop.jpg",
        alt: "Hip-Hop dancers practicing a group routine",
        description:
            "An energetic street dance style with dynamic movement, rhythm, and personal expression."
    },
    {
        name: "Contemporary",
        image: "/assets/Dance/contemporary dance.jpg",
        alt: "Contemporary dancer moving across a studio",
        description:
            "A creative dance form that blends techniques and uses movement to explore ideas and emotion."
    },
    {
        name: "Bollywood",
        image: "/assets/Dance/bollywood dance.jpg",
        alt: "Dancers performing a colorful Bollywood routine",
        description:
            "A vibrant style inspired by Indian cinema, combining expressive gestures and varied dance influences."
    }
];

export default function DanceStyles() {
    return (
        <>
            <Navbar />

            <Box component="main" className="dance-styles-page">
                <Box className="page-header">
                    <Typography
                        variant="h1"
                        component="h1"
                        className="dance-styles-title"
                    >
                        Explore Dance Styles
                    </Typography>

                    <Typography
                        component="p"
                        className="page-lead"
                    >
                        Discover dance forms from India's classical
                        traditions to contemporary global styles.
                    </Typography>
                </Box>

                <Box className="card-grid">
                    {danceStyles.map((style) => (
                        <Box
                            component="section"
                            className="dance-style-card"
                            key={style.name}
                        >
                            <Box
                                component="img"
                                src={style.image}
                                alt={style.alt}
                                loading="lazy"
                            />

                            <Box className="card-body">
                                <Typography
                                    variant="h2"
                                    component="h2"
                                >
                                    {style.name}
                                </Typography>

                                <Typography component="p">
                                    {style.description}
                                </Typography>
                            </Box>
                        </Box>
                    ))}
                </Box>

                <Box className="dance-styles-cta">
                    <Button
                        component="a"
                        href="/academies"
                        variant="contained"
                        className="button-link"
                    >
                        Find an academy that teaches these styles
                    </Button>
                </Box>
            </Box>

            <Footer />
        </>
    );
}
