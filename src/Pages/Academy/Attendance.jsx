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
import "../../Assets/Css/AcademyCss/Attendance.css";

const attendanceRecords = [
  {
    id: 1,
    name: "Riya Mehta",
    danceStyle: "Kathak",
    date: "24 August 2026",
    status: "Present",
  },
  {
    id: 2,
    name: "Arjun Patel",
    danceStyle: "Bharatanatyam",
    date: "24 August 2026",
    status: "Present",
  },
  {
    id: 3,
    name: "Sana Khan",
    danceStyle: "Kathak",
    date: "24 August 2026",
    status: "Absent",
  },
];

const AcademyAttendance = () => {
  return (
    <Box className="academy-attendance-page">
      <AcademyNavbar />

      <Box component="main" className="academy-attendance-main">
        <Box className="academy-attendance-header">
          <Typography
            variant="h4"
            className="academy-attendance-title"
          >
            Attendance Records
          </Typography>

          <Typography className="academy-attendance-description">
            Track recent student attendance across scheduled dance sessions.
          </Typography>
        </Box>

        <TableContainer
          component={Paper}
          className="academy-attendance-table-wrap"
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Student Name</TableCell>
                <TableCell>Dance Style</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Attendance Status</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {attendanceRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>{record.name}</TableCell>

                  <TableCell>{record.danceStyle}</TableCell>

                  <TableCell>{record.date}</TableCell>

                  <TableCell>
                    <span
                      className={`attendance-status attendance-status-${record.status.toLowerCase()}`}
                    >
                      {record.status}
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

export default AcademyAttendance;