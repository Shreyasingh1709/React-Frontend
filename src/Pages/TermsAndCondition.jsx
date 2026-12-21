
import React from "react";
import { Box, Typography, Link } from "@mui/material";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "../Assets/Css/TermsAndCondition.css";

const TermsAndConditions = () => {
  return (
    <>
      <Navbar />

      <Box component="main" className="terms-page">

        <Box className="page-header">
          <Typography
            variant="h1"
            component="h1"
            className="terms-main-title"
          >
            Terms and Conditions
          </Typography>

          <Typography component="p" className="page-lead">
            These terms apply when you access or use Taalora. By using the
            website, you agree to these terms.
          </Typography>
        </Box>

        <Box component="section" className="terms-section">
          <Typography variant="h2" component="h2">
            Using Taalora
          </Typography>

          <Typography component="p">
            Taalora helps dancers discover academies and helps academies
            manage information such as student records, applications,
            appointments, schedules, attendance, and payment records.
            Available features may vary.
          </Typography>

          <Typography component="p">
            You agree to provide accurate information, keep your account
            details secure, and use the website lawfully.
          </Typography>

          <Typography component="p">
            Do not access another person's account or disrupt the website.
          </Typography>
        </Box>

        <Box component="section" className="terms-section">
          <Typography variant="h2" component="h2">
            Academies, classes, and payments
          </Typography>

          <Typography component="p">
            Academies are responsible for the accuracy of their listings,
            class details, schedules, fees, and their arrangements with
            students. Confirm relevant details directly with an academy
            before making a booking or payment.
          </Typography>

          <Typography component="p">
            Any payment or booking terms presented by an academy apply to
            that transaction. Taalora's payment-record features do not,
            by themselves, guarantee or process a payment.
          </Typography>
        </Box>

        <Box component="section" className="terms-section">
          <Typography variant="h2" component="h2">
            Your content
          </Typography>

          <Typography component="p">
            You remain responsible for content and information you submit.
            You must have the rights and permissions needed to share it.
          </Typography>

          <Typography component="p">
            You allow Taalora to use submitted content as needed to operate
            and display the services you request.
          </Typography>
        </Box>

        <Box component="section" className="terms-section">
          <Typography variant="h2" component="h2">
            Availability and liability
          </Typography>

          <Typography component="p">
            We aim to keep Taalora useful and available, but features may
            change or be unavailable.
          </Typography>

          <Typography component="p">
            To the extent allowed by applicable law, Taalora is provided
            without guarantees, and Taalora is not responsible for indirect
            losses arising from use of the website.
          </Typography>
        </Box>

        <Box component="section" className="terms-section">
          <Typography variant="h2" component="h2">
            Changes and contact
          </Typography>

          <Typography component="p">
            These terms may be updated as Taalora changes. Continued use
            after an update means you accept the revised terms.
          </Typography>

          <Typography component="p">
            For questions, visit our{" "}
            <Link href="/contact">Contact page</Link>.
          </Typography>
        </Box>

      </Box>

      <Footer />
    </>
  );
};

export default TermsAndConditions;
