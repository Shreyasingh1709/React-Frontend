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
import "../../Assets/Css/AcademyCss/Students.css";

const studentRecords = [
  {
    id: 1,
    name: "Riya Mehta",
    email: "riya.mehta@example.com",
    phone: "+91 98765 12345",
    joiningDate: "10 June 2026",
    danceStyle: "Kathak",
    status: "Active",
  },
  {
    id: 2,
    name: "Arjun Patel",
    email: "arjun.patel@example.com",
    phone: "+91 98765 22222",
    joiningDate: "18 May 2026",
    danceStyle: "Bharatanatyam",
    status: "Active",
  },
  {
    id: 3,
    name: "Sana Khan",
    email: "sana.khan@example.com",
    phone: "+91 98765 33333",
    joiningDate: "2 July 2026",
    danceStyle: "Kathak",
    status: "On hold",
  },
];

const AcademyStudents = () => {
  return (
    <Box className="academy-students-page">
      <AcademyNavbar />

      <Box component="main" className="academy-students-main">
        <Box className="academy-students-header">
          <Typography
            variant="h4"
            className="academy-students-title"
          >
            Student Records
          </Typography>

          <Typography className="academy-students-description">
            View enrolled dancers, contact details, joining dates, and active statuses.
          </Typography>
        </Box>

        <TableContainer
          component={Paper}
          className="academy-students-table-wrap"
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Student Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Phone Number</TableCell>
                <TableCell>Joining Date</TableCell>
                <TableCell>Dance Style</TableCell>
                <TableCell>Student Status</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {studentRecords.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.email}</TableCell>
                  <TableCell>{student.phone}</TableCell>
                  <TableCell>{student.joiningDate}</TableCell>
                  <TableCell>{student.danceStyle}</TableCell>
                  <TableCell>
                    <span
                      className={`academy-student-status academy-student-status-${student.status
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {student.status}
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

export default AcademyStudents;