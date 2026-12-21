
import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  MenuItem,
  Container,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const pages = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Academies", path: "/academies" },
  { name: "Dance Styles", path: "/dance-styles" },
  { name: "Events", path: "/events" },
  { name: "Contact", path: "/contact" },
];

const helpPages = [
  { name: "FAQ", path: "/faq" },
  { name: "Quick Enquiry", path: "/quick-enquiry" },
  { name: "Terms & Conditions", path: "/terms-and-conditions" },
  { name: "Privacy Policy", path: "/privacy-policy" },
];

function Navbar() {
  const location = useLocation();

  const [helpAnchor, setHelpAnchor] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentPath = location.pathname;

  const isActivePath = (path) => currentPath === path;

  const isHelpActive = helpPages.some(
    (item) => item.path === currentPath
  );

  const handleHelpOpen = (event) => {
    setHelpAnchor(event.currentTarget);
  };

  const handleHelpClose = () => {
    setHelpAnchor(null);
  };

  const handleMobileClose = () => {
    setMobileOpen(false);
  };

  // DESKTOP NAVIGATION STYLES
  const navButtonStyle = (active) => ({
    position: "relative",
    color: active ? "#7626b8" : "#3b174d",
    fontWeight: active ? 800 : 600,
    fontSize: "14px",
    textTransform: "none",
    px: 1.6,
    py: 1.2,
    borderRadius: "9px",
    minHeight: "42px",
    backgroundColor: active ? "#f3e5fa" : "transparent",
    transition: "all 0.25s ease",

    "&::after": {
      content: '""',
      position: "absolute",
      bottom: "3px",
      left: "18%",
      width: "64%",
      height: "3px",
      borderRadius: "10px",
      background:
        "linear-gradient(110deg, #f472b6, #c052c9, #7626b8)",
      transform: active ? "scaleX(1)" : "scaleX(0)",
      transformOrigin: "center",
      transition: "transform 0.25s ease",
    },

    "&:hover": {
      color: "#7626b8",
      backgroundColor: "#f3e5fa",
    },

    "&:hover::after": {
      transform: "scaleX(1)",
    },
  });

  // LOGIN BUTTON STYLE
  const loginButtonStyle = {
    background:
      "linear-gradient(110deg, #f472b6 0%, #c052c9 48%, #7626b8 100%)",
    color: "#ffffff",
    borderRadius: "25px",
    px: 3.5,
    py: 1.1,
    textTransform: "none",
    fontWeight: 700,
    boxShadow: "0 5px 18px rgba(192, 82, 201, 0.28)",
    transition: "all 0.3s ease",

    "&:hover": {
      background:
        "linear-gradient(110deg, #f98ac5 0%, #ce62db 48%, #873bd0 100%)",
      boxShadow: "0 7px 24px rgba(192, 82, 201, 0.42)",
      transform: "translateY(-2px)",
    },
  };

  // MOBILE NAVIGATION STYLES
  const mobileItemStyle = (active) => ({
    borderRadius: "9px",
    mb: 0.5,
    color: active ? "#7626b8" : "#3b174d",
    backgroundColor: active ? "#f8effb" : "transparent",
    borderLeft: active
      ? "4px solid #c052c9"
      : "4px solid transparent",
    transition: "all 0.2s ease",

    "&:hover": {
      backgroundColor: "#f6eef9",
      color: "#7626b8",
    },

    "& .MuiListItemText-primary": {
      fontWeight: active ? 700 : 500,
    },
  });

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "#ffffff",
        color: "#29213f",
        borderBottom: "1px solid #e7d7ee",
        boxShadow: "0 3px 15px rgba(59, 23, 77, 0.04)",
        zIndex: 1100,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: "80px" }}>

          {/* LOGO */}
          <Box
            component={Link}
            to="/"
            onClick={handleMobileClose}
            sx={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
              mr: 4,
              flexShrink: 0,
            }}
          >
            <Box
              component="img"
              src="/assets/Home/Logo.png"
              alt="Taalora Logo"
              sx={{
                width: { xs: "110px", md: "140px" },
                height: "auto",
                objectFit: "contain",
              }}
            />
          </Box>

          {/* DESKTOP NAVIGATION */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              justifyContent: "center",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            {pages.map((page) => {
              const active = isActivePath(page.path);

              return (
                <Button
                  key={page.name}
                  component={NavLink}
                  to={page.path}
                  end={page.path === "/"}
                  className={active ? "taalora-nav-active" : ""}
                  sx={navButtonStyle(active)}
                >
                  {page.name}
                </Button>
              );
            })}

            {/* HELP DROPDOWN */}
            <Button
              onClick={handleHelpOpen}
              aria-haspopup="true"
              aria-expanded={Boolean(helpAnchor)}
              endIcon={
                <ExpandMoreIcon
                  sx={{
                    transition: "transform 0.25s ease",
                    transform: helpAnchor
                      ? "rotate(180deg)"
                      : "rotate(0deg)",
                  }}
                />
              }
              className={isHelpActive ? "taalora-nav-active" : ""}
              sx={navButtonStyle(isHelpActive)}
            >
              Help
            </Button>

            <Menu
              anchorEl={helpAnchor}
              open={Boolean(helpAnchor)}
              onClose={handleHelpClose}
              PaperProps={{
                sx: {
                  mt: 1.5,
                  minWidth: 210,
                  border: "1px solid #e7d7ee",
                  borderRadius: "12px",
                  boxShadow: "0 10px 30px rgba(59, 23, 77, 0.12)",
                  p: 0.7,
                },
              }}
            >
              {helpPages.map((item) => {
                const active = isActivePath(item.path);

                return (
                  <MenuItem
                    key={item.name}
                    component={NavLink}
                    to={item.path}
                    onClick={handleHelpClose}
                    sx={{
                      borderRadius: "8px",
                      mb: 0.3,
                      color: active ? "#7626b8" : "#3b174d",
                      backgroundColor: active
                        ? "#f8effb"
                        : "transparent",
                      fontWeight: active ? 700 : 500,

                      "&:hover": {
                        backgroundColor: "#f6eef9",
                        color: "#7626b8",
                      },
                    }}
                  >
                    {item.name}
                  </MenuItem>
                );
              })}
            </Menu>
          </Box>

          {/* DESKTOP LOGIN */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              ml: 2,
            }}
          >
            <Button
              component={Link}
              to="/login"
              variant="contained"
              sx={loginButtonStyle}
            >
              Login
            </Button>
          </Box>

          {/* MOBILE MENU BUTTON */}
          <Box sx={{ display: { xs: "flex", md: "none" }, ml: "auto" }}>
            <IconButton
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              sx={{
                color: "#7626b8",
                border: "1px solid #e7d7ee",
                borderRadius: "9px",
                p: 1,
                "&:hover": {
                  backgroundColor: "#f6eef9",
                },
              }}
            >
              <MenuIcon />
            </IconButton>
          </Box>

        </Toolbar>
      </Container>

      {/* MOBILE DRAWER */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleMobileClose}
        PaperProps={{
          sx: {
            width: 280,
            backgroundColor: "#ffffff",
            boxShadow: "-8px 0 30px rgba(59, 23, 77, 0.10)",
          },
        }}
      >
        <Box sx={{ p: 2.5 }}>

          {/* MOBILE DRAWER HEADER */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: "#7626b8",
                fontWeight: 800,
                letterSpacing: "1.5px",
              }}
            >
              TAALORA
            </Typography>

            <IconButton
              onClick={handleMobileClose}
              aria-label="Close navigation menu"
              sx={{ color: "#7626b8" }}
            >
              <Typography component="span" sx={{ fontSize: "23px" }}>
                ×
              </Typography>
            </IconButton>
          </Box>

          <Divider sx={{ mb: 2, borderColor: "#e7d7ee" }} />

          {/* MAIN MOBILE LINKS */}
          <Typography
            sx={{
              px: 1.5,
              mb: 1,
              color: "#9a7aa8",
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "1.2px",
            }}
          >
            MAIN MENU
          </Typography>

          <List disablePadding>
            {pages.map((page) => (
              <ListItem key={page.name} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={page.path}
                  end={page.path === "/"}
                  onClick={handleMobileClose}
                  sx={mobileItemStyle(isActivePath(page.path))}
                >
                  <ListItemText primary={page.name} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 2, borderColor: "#e7d7ee" }} />

          {/* MOBILE HELP LINKS */}
          <Typography
            sx={{
              px: 1.5,
              mb: 1,
              color: "#9a7aa8",
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "1.2px",
            }}
          >
            HELP & SUPPORT
          </Typography>

          <List disablePadding>
            {helpPages.map((item) => (
              <ListItem key={item.name} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={item.path}
                  onClick={handleMobileClose}
                  sx={mobileItemStyle(isActivePath(item.path))}
                >
                  <ListItemText primary={item.name} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 2, borderColor: "#e7d7ee" }} />

          {/* MOBILE LOGIN */}
          <Button
            component={Link}
            to="/login"
            variant="contained"
            fullWidth
            onClick={handleMobileClose}
            sx={loginButtonStyle}
          >
            Login
          </Button>

        </Box>
      </Drawer>
    </AppBar>
  );
}

export default Navbar;
