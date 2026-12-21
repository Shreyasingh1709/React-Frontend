
import React from "react";
import { Box, Typography } from "@mui/material";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Assets/Css/Events.css";

const upcomingPerformances = [
    {
        title: "Stories in Rhythm",
        image: "/assets/Dance/classic event.jpg",
        alt: "Nritya Kala Academy performers presenting a classical dance",
        date: "17 January 2027 · Ravindra Manch, Jaipur",
        performer: "Nritya Kala Academy",
        description:
            "An evening of Kathak storytelling and live rhythm, featuring students and instructors."
    },
    {
        title: "Moving Together",
        image: "/assets/Dance/contemporary dace performance.jpg",
        alt: "Rhythm Roots dancers performing a contemporary group piece",
        date: "7 February 2027 · The Studio Theatre, Pune",
        performer: "Rhythm Roots Dance Studio",
        description:
            "A contemporary dance showcase celebrating collaboration and creative movement."
    }
];

const pastPerformances = [
    {
        title: "Evening of Grace",
        image: "/assets/Dance/classical dancers performing.jpg",
        alt: "Classical dancers performing at Evening of Grace",
        date: "12 August 2026 · Kalakshetra Hall, Chennai",
        performer: "Lasya Dance Centre",
        description:
            "Students shared Bharatanatyam and Kuchipudi pieces in a family-friendly showcase."
    }
];

const competitions = [
    {
        title: "Taalora Rising Stars",
        image: "/assets/Dance/Young dancers preparing for a dance competition.jpg",
        alt: "Young dancers preparing for a dance competition",
        date: "21 February 2027 · City Arts Auditorium, Jaipur",
        description:
            "Students can present solo or group routines in classical, folk, and contemporary categories.",
        registration:
            "Ask your dance academy for entry details by 31 January 2027."
    },
    {
        title: "Rhythm and Motion Challenge",
        image: "/assets/Dance/Dance teams competing in a stage showcase.jpg",
        alt: "Dance teams competing in a stage showcase",
        date: "6 March 2027 · Balewadi Cultural Centre, Pune",
        description:
            "A friendly team competition for hip-hop, Bollywood, and contemporary dance groups.",
        registration:
            "Team entries are open through participating academies until 14 February 2027."
    }
];

function PerformanceCard({ event }) {
    return (
        <Box component="article" className="event-card">
            <Box
                component="img"
                src={event.image}
                alt={event.alt}
                loading="lazy"
            />

            <Box className="card-body">
                <Typography variant="h3" component="h4">
                    {event.title}
                </Typography>

                <Typography component="p" className="card-meta">
                    {event.date}
                </Typography>

                <Typography component="p">
                    <strong>Performer:</strong> {event.performer}
                </Typography>

                <Typography component="p">
                    {event.description}
                </Typography>
            </Box>
        </Box>
    );
}

function CompetitionCard({ event }) {
    return (
        <Box component="article" className="event-card">
            <Box
                component="img"
                src={event.image}
                alt={event.alt}
                loading="lazy"
            />

            <Box className="card-body">
                <Typography variant="h3" component="h3">
                    {event.title}
                </Typography>

                <Typography component="p" className="card-meta">
                    {event.date}
                </Typography>

                <Typography component="p">
                    {event.description}
                </Typography>

                <Typography component="p">
                    <strong>Registration:</strong> {event.registration}
                </Typography>
            </Box>
        </Box>
    );
}

export default function Events() {
    return (
        <>
            <Navbar />

            <Box component="main" className="events-page">
                <Box className="page-header">
                    <Typography
                        variant="h1"
                        component="h1"
                        className="events-title"
                    >
                        Dance Events
                    </Typography>

                    <Typography component="p" className="page-lead">
                        Explore upcoming showcases, past recitals, and
                        community dance competitions.
                    </Typography>
                </Box>

                {/* Dance Performances */}
                <Box component="section" className="section-group">
                    <Typography variant="h2" component="h2">
                        Dance Performances
                    </Typography>

                    <Typography variant="h3" component="h3">
                        Upcoming Performances
                    </Typography>

                    <Box className="card-grid card-grid-2">
                        {upcomingPerformances.map((event) => (
                            <PerformanceCard
                                key={event.title}
                                event={event}
                            />
                        ))}
                    </Box>

                    <Typography variant="h3" component="h3">
                        Past Performances
                    </Typography>

                    <Box className="card-grid card-grid-2">
                        {pastPerformances.map((event) => (
                            <PerformanceCard
                                key={event.title}
                                event={event}
                            />
                        ))}
                    </Box>
                </Box>

                {/* Dance Competitions */}
                <Box component="section" className="section-group">
                    <Typography variant="h2" component="h2">
                        Dance Competitions
                    </Typography>

                    <Box className="card-grid card-grid-2">
                        {competitions.map((event) => (
                            <CompetitionCard
                                key={event.title}
                                event={event}
                            />
                        ))}
                    </Box>
                </Box>
            </Box>

            <Footer />
        </>
    );
}
