
import React, { useState } from "react";
import {
    Box,
    Typography,
    TextField,
    Button
} from "@mui/material";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "../Assets/Css/Contact.css";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [emailError, setEmailError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        if (name === "email") {
            setEmailError("");
        }

        setSuccessMessage("");
    };

    const validateEmail = () => {
        const emailPattern =
            /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!emailPattern.test(formData.email)) {
            setEmailError("Please enter a valid email address.");
            return false;
        }

        setEmailError("");
        return true;
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!validateEmail()) {
            return;
        }

        setSuccessMessage(
            `Thank you, ${formData.name}! Your message has been received. We appreciate you contacting Taalora.`
        );

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });
    };

    return (
        <>
            <Navbar />

            <Box
                className="contact-page"
                style={{
                    "--contact-background": 'url("/assets/Home/Contact%20us.jpg")'
                }}
            >
                <Box component="main">

                    <Box className="page-header">
                        <Typography
                            variant="h1"
                            component="h1"
                            className="contact-title"
                        >
                            Contact Us
                        </Typography>

                        <Typography
                            component="p"
                            className="page-lead"
                        >
                            Have a question about discovering an academy
                            or managing your account? Get in touch with
                            our team.
                        </Typography>
                    </Box>

                    <Box className="contact-container">

                        {/* Contact information */}

                        <Box
                            component="section"
                            className="contact-info card-padded"
                        >
                            <Typography
                                variant="h2"
                                component="h2"
                            >
                                Get in Touch
                            </Typography>

                            <Typography component="p">
                                We would love to hear from you! Contact
                                us if you need help with your dance journey.
                            </Typography>

                            <Typography
                                variant="h3"
                                component="h3"
                            >
                                Direct Contact
                            </Typography>

                            <ul className="info-list">
                                <li>
                                    <strong>Email:</strong>{" "}
                                    hello@taalora.example
                                </li>
                                <li>
                                    <strong>Phone:</strong>{" "}
                                    +91 1800 123 4567
                                </li>
                                <li>
                                    <strong>Office hours:</strong>{" "}
                                    Monday to Friday, 9:00 AM to 5:00 PM
                                </li>
                            </ul>

                            <Typography component="p">
                                Looking for quick answers? Browse our{" "}
                                <a href="/faq">
                                    Frequently Asked Questions
                                </a>{" "}
                                or submit a{" "}
                                <a href="/quick-enquiry">
                                    Quick Enquiry
                                </a>.
                            </Typography>
                        </Box>

                        {/* Contact form */}

                        <Box
                            component="section"
                            className="contact-form card-padded"
                        >
                            <Typography
                                variant="h2"
                                component="h2"
                            >
                                Send Us a Message
                            </Typography>

                            <Typography component="p">
                                Fill in the form below and our team
                                will be happy to assist you.
                            </Typography>

                            <Box
                                component="form"
                                onSubmit={handleSubmit}
                                noValidate
                            >
                                <Box className="contact-field">
                                    <label htmlFor="contact-name">
                                        Name:
                                    </label>

                                    <TextField
                                        id="contact-name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        fullWidth
                                        required
                                        placeholder="Enter your name"
                                    />
                                </Box>

                                <Box className="contact-field">
                                    <label htmlFor="contact-email">
                                        Email:
                                    </label>

                                    <TextField
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        onBlur={validateEmail}
                                        fullWidth
                                        required
                                        placeholder="Enter your email"
                                        error={Boolean(emailError)}
                                        helperText={emailError}
                                    />
                                </Box>

                                <Box className="contact-field">
                                    <label htmlFor="contact-subject">
                                        Subject:
                                    </label>

                                    <TextField
                                        id="contact-subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        fullWidth
                                        required
                                        placeholder="Enter subject"
                                    />
                                </Box>

                                <Box className="contact-field">
                                    <label htmlFor="contact-message">
                                        Message:
                                    </label>

                                    <TextField
                                        id="contact-message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        fullWidth
                                        required
                                        multiline
                                        rows={5}
                                        placeholder="Write your message"
                                    />
                                </Box>

                                <Button
                                    type="submit"
                                    variant="contained"
                                    className="contact-submit"
                                >
                                    Send Message
                                </Button>
                            </Box>

                            {successMessage && (
                                <Typography
                                    className="success-message"
                                    role="status"
                                >
                                    {successMessage}
                                </Typography>
                            )}
                        </Box>

                    </Box>
                </Box>
            </Box>

            <Footer />
        </>
    );
}
