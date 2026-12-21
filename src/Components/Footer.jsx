
import React from "react";
import { Box, Container, Typography, Link } from "@mui/material";

const Footer = () => {
  return (
    <Box component="footer" className="taalora-footer public-footer">
      <Container className="footer-container">

        {/* Footer Brand */}
        <Box className="footer-brand">
          <Typography component="h2">
            TAALORA
          </Typography>

          <Typography component="p">
            Where passion meets the art of dance.
            Discover dance styles, explore academies
            and begin your dance journey with us.
          </Typography>
        </Box>

        {/* Explore */}
        <Box className="footer-column">
          <Typography component="h3">
            Explore
          </Typography>

          <Box component="ul">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/academies">Academies</Link></li>
            <li><Link href="/dance-styles">Dance Styles</Link></li>
            <li><Link href="/events">Events</Link></li>
          </Box>
        </Box>

        {/* Help & Support */}
        <Box className="footer-column">
          <Typography component="h3">
            Help & Support
          </Typography>

          <Box component="ul">
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/quick-enquiry">Quick Enquiry</Link></li>
            <li>
              <Link href="/terms-and-conditions">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy">
                Privacy Policy
              </Link>
            </li>
          </Box>
        </Box>

      </Container>

      {/* Footer Bottom */}
      <Box className="footer-bottom">
        <Typography component="p">
          © 2026 Taalora. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
