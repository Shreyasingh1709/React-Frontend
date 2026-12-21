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
import "../../Assets/Css/AcademyCss/Schedules.css";

const classSchedules = [
  {
    id: 1,
    danceStyle: "Kathak",
    instructor: "Meera Sharma",
    days: "Monday and Wednesday",
    time: "5:00 PM",
    duration: "60 minutes",
    level: "Beginner",
  },
  {
    id: 2,
    danceStyle: "Kathak",
    instructor: "Meera Sharma",
    days: "Tuesday and Thursday",
    time: "6:15 PM",
    duration: "75 minutes",
    level: "Intermediate",
  },
  {
    id: 3,
    danceStyle: "Bharatanatyam",
    instructor: "Ananya Rao",
    days: "Saturday",
    time: "10:00 AM",
    duration: "90 minutes",
    level: "All levels",
  },
  {
    id: 4,
    danceStyle: "Bollywood",
    instructor: "Nisha Kapoor",
    days: "Friday",
    time: "6:00 PM",
    duration: "60 minutes",
    level: "Beginner",
  },
];

const AcademySchedules = () => {
  return (
    <Box className="academy-schedules-page">
      <AcademyNavbar />

      <Box component="main" className="academy-schedules-main">
        <Box className="academy-schedules-header">
          <Typography
            variant="h4"
            className="academy-schedules-title"
          >
            Class Schedules
          </Typography>

          <Typography className="academy-schedules-description">
            Weekly class timetable, instructors, durations, and skill levels.
          </Typography>
        </Box>

        <TableContainer
          component={Paper}
          className="academy-schedules-table-wrap"
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Dance Style</TableCell>
                <TableCell>Instructor Name</TableCell>
                <TableCell>Class Days</TableCell>
                <TableCell>Class Time</TableCell>
                <TableCell>Duration</TableCell>
                <TableCell>Class Level</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {classSchedules.map((schedule) => (
                <TableRow key={schedule.id}>
                  <TableCell>{schedule.danceStyle}</TableCell>
                  <TableCell>{schedule.instructor}</TableCell>
                  <TableCell>{schedule.days}</TableCell>
                  <TableCell>{schedule.time}</TableCell>
                  <TableCell>{schedule.duration}</TableCell>
                  <TableCell>
                    <span
                      className={`academy-schedule-level academy-schedule-level-${schedule.level
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {schedule.level}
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

export default AcademySchedules;