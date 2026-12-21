
import React from "react";
import {
  Box,
  Typography,
  Link
} from "@mui/material";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "../Assets/Css/PrivacyPolicy.css";

const PrivacyPolicy = () => {
  return (
    <>
      <Navbar />

      <Box component="main" className="privacy-policy-page">

        <Box className="page-header">
          <Typography
            variant="h1"
            component="h1"
            className="privacy-main-title"
          >
            Privacy Policy
          </Typography>

          <Typography component="p" className="page-lead">
            This policy explains how information may be handled when you use
            Taalora. The information involved depends on the features you use.
          </Typography>
        </Box>

        <Box component="section" className="privacy-section">
          <Typography variant="h2" component="h2">
            Information you provide
          </Typography>

          <Typography component="p">
            Depending on how you use Taalora, this may include account and
            contact details, student or academy profile information,
            applications, appointment requests, schedules, attendance,
            payment records, and messages sent through enquiry forms.
          </Typography>
        </Box>

        <Box component="section" className="privacy-section">
          <Typography variant="h2" component="h2">
            How information is used
          </Typography>

          <Typography component="p">
            Information may be used to provide and maintain requested features,
            connect students with academies, manage account activity, respond
            to enquiries, and protect the website from misuse.
          </Typography>
        </Box>

        <Box component="section" className="privacy-section">
          <Typography variant="h2" component="h2">
            When information may be shared
          </Typography>

          <Typography component="p">
            Information may be shown to an academy or user when needed for a
            feature you choose, such as an application or appointment request.
            Information may also be disclosed when required by law.
          </Typography>

          <Typography component="p">
            Taalora should only share information with service providers where
            they are actually used to operate the service.
          </Typography>
        </Box>

        <Box component="section" className="privacy-section">
          <Typography variant="h2" component="h2">
            Retention and security
          </Typography>

          <Typography component="p">
            Information should be kept only for as long as needed for the
            purpose it was collected or as required by law.
          </Typography>

          <Typography component="p">
            Appropriate safeguards should be used to protect it, although no
            online service can guarantee absolute security.
          </Typography>
        </Box>

        <Box component="section" className="privacy-section">
          <Typography variant="h2" component="h2">
            Your choices and contact
          </Typography>

          <Typography component="p">
            For questions about your information or to request an update,
            contact us through the{" "}
            <Link href="/contact">Contact page</Link>. Applicable privacy
            rights may depend on your location.
          </Typography>

          <Typography component="p">
            This policy may be updated when Taalora's features or practices
            change.
          </Typography>
        </Box>

      </Box>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;
