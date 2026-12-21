import React from "react";
import {
  Box,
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
import "../../Assets/Css/AcademyCss/Appointments.css";

const sampleAppointments = [
  {
    id: 1,
    name: "Riya Mehta",
    date: "10 September 2026",
    time: "4:30 PM",
    email: "riya.mehta@example.com",
    phone: "+91 98765 12345",
    status: "Confirmed",
  },
  {
    id: 2,
    name: "Devika Shah",
    date: "12 September 2026",
    time: "11:00 AM",
    email: "devika.shah@example.com",
    phone: "+91 98765 44444",
    status: "Requested",
  },
  {
    id: 3,
    name: "Karan Joshi",
    date: "14 September 2026",
    time: "3:00 PM",
    email: "karan.joshi@example.com",
    phone: "+91 98765 55555",
    status: "Rescheduled",
  },
];

const AcademyAppointments = () => {
  return (
    <Box className="academy-appointments-page">
      <AcademyNavbar />

      <Box component="main" className="academy-appointments-main">
        <Box className="academy-appointments-header">
          <Typography
            variant="h4"
            className="academy-appointments-title"
          >
            Appointment Requests
          </Typography>

          <Typography className="academy-appointments-description">
            Review scheduled studio visits and student consultation times.
          </Typography>
        </Box>

        <TableContainer
          component={Paper}
          className="academy-appointments-table-wrap"
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Student Name</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Time</TableCell>
                <TableCell>Contact Information</TableCell>
                <TableCell>Appointment Status</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {sampleAppointments.map((appointment) => (
                <TableRow key={appointment.id}>
                  <TableCell>{appointment.name}</TableCell>

                  <TableCell>{appointment.date}</TableCell>

                  <TableCell>{appointment.time}</TableCell>

                  <TableCell>
                    <Typography className="appointment-contact">
                      {appointment.email}
                    </Typography>

                    <Typography className="appointment-contact">
                      {appointment.phone}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <span
                      className={`appointment-status appointment-status-${appointment.status.toLowerCase()}`}
                    >
                      {appointment.status}
                    </span>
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

export default AcademyAppointments;