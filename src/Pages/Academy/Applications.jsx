import React from "react";
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import AcademyNavbar from "../../Components/AcademyNavbar";
import AcademyFooter from "../../Components/AcademyFooter";
import "../../Assets/Css/AcademyCss/Applications.css";

const sampleApplications = [
  {
    id: 1,
    name: "Devika Shah",
    date: "21 August 2026",
    danceStyle: "Kathak",
    email: "devika.shah@example.com",
    phone: "+91 98765 44444",
    status: "Pending",
  },
  {
    id: 2,
    name: "Karan Joshi",
    date: "19 August 2026",
    danceStyle: "Bharatanatyam",
    email: "karan.joshi@example.com",
    phone: "+91 98765 55555",
    status: "Pending",
  },
  {
    id: 3,
    name: "Neha Verma",
    date: "15 August 2026",
    danceStyle: "Kathak",
    email: "neha.verma@example.com",
    phone: "+91 98765 66666",
    status: "Pending",
  },
];

const AcademyApplications = () => {
  return (
    <Box className="academy-applications-page">
      <AcademyNavbar />

      <Box component="main" className="academy-applications-main">
        <Box className="academy-applications-header">
          <Typography variant="h4" className="academy-applications-title">
            Student Applications
          </Typography>

          <Typography className="academy-applications-description">
            Accept and Reject are sample buttons; no application status will
            be changed.
          </Typography>
        </Box>

        <TableContainer
          component={Paper}
          className="academy-applications-table-wrap"
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Student Name</TableCell>
                <TableCell>Application Date</TableCell>
                <TableCell>Selected Dance Style</TableCell>
                <TableCell>Contact Information</TableCell>
                <TableCell>Application Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {sampleApplications.map((application) => (
                <TableRow key={application.id}>
                  <TableCell>{application.name}</TableCell>

                  <TableCell>{application.date}</TableCell>

                  <TableCell>{application.danceStyle}</TableCell>

                  <TableCell>
                    <Typography className="application-contact">
                      {application.email}
                    </Typography>
                    <Typography className="application-contact">
                      {application.phone}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <span className="application-status">
                      {application.status}
                    </span>
                  </TableCell>

                  <TableCell>
                    <Box className="application-actions">
                      <Button
                        component="a"
                        href="/academy/dashboard"
                        variant="contained"
                        className="application-accept-button"
                      >
                        Accept
                      </Button>

                      <Button
                        component="a"
                        href="/academy/dashboard"
                        variant="contained"
                        className="application-reject-button"
                      >
                        Reject
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <AcademyFooter />
    </Box>
  );
};

export default AcademyApplications;