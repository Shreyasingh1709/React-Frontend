
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";

import "../../Assets/Css/StudentCss/Appointments.css";

const initialAppointments = [
  {
    date: "2026-12-18",
    time: "16:30",
    academy: "Nritya Kala Academy",
    status: "Confirmed",
  },
  {
    date: "2026-12-24",
    time: "11:00",
    academy: "Lasya Dance Centre",
    status: "Requested",
  },
];

const academyOptions = [
  "Nritya Kala Academy",
  "Rhythm Roots Dance Studio",
  "Lasya Dance Centre",
];

function Appointments() {
  const today = new Date();

  const minimumDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const [formData, setFormData] = useState({
    academy: "Nritya Kala Academy",
    date: "",
    time: "",
    message: "",
  });

  const [appointments, setAppointments] = useState([]);
  const [focusedField, setFocusedField] = useState(null);

  useEffect(() => {
    try {
      const savedAppointments = JSON.parse(
        localStorage.getItem("appointments") || "[]"
      );

      setAppointments([
        ...initialAppointments,
        ...savedAppointments,
      ]);
    } catch (error) {
      console.error("Unable to load appointments:", error);
      setAppointments(initialAppointments);
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.date < minimumDate) {
      alert("Please select today or a future date.");
      return;
    }

    const appointment = {
      ...formData,
      status: "Requested",
    };

    try {
      const savedAppointments = JSON.parse(
        localStorage.getItem("appointments") || "[]"
      );

      const updatedAppointments = [
        ...savedAppointments,
        appointment,
      ];

      localStorage.setItem(
        "appointments",
        JSON.stringify(updatedAppointments)
      );

      setAppointments([
        ...initialAppointments,
        ...updatedAppointments,
      ]);

      setFormData({
        academy: "Nritya Kala Academy",
        date: "",
        time: "",
        message: "",
      });

      setFocusedField(null);

      
    } catch (error) {
      console.error("Unable to save appointment:", error);
      alert("Unable to save your appointment. Please try again.");
    }
  };

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatTime = (time) => {
    return new Date(`2000-01-01T${time}`).toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="link-button-page appointments-page">
      <StudentNavbar />

      <main className="appointments-main">

        {/* Page Header */}

        <div className="page-header">
          <h1>Appointments</h1>
          <p className="page-lead">
            Request a studio visit or view your upcoming scheduled appointments.
          </p>
        </div>

        {/* Request Appointment */}

        <Box className="appointment-card">
          <Typography
            variant="h5"
            className="appointment-section-title"
          >
            Request an Appointment
          </Typography>

          <Typography className="appointment-description">
            Submit a request for your preferred academy visit.
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            className="appointment-form"
          >

            {/* Academy Name */}

            <TextField
              select
              fullWidth
              label="Academy name"
              name="academy"
              value={formData.academy}
              onChange={handleChange}
              required
            >
              {academyOptions.map((academy) => (
                <MenuItem key={academy} value={academy}>
                  {academy}
                </MenuItem>
              ))}
            </TextField>

            {/* Preferred Date */}

            <Box className="appointment-date-field">
              <TextField
                fullWidth
                label="Preferred date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                onFocus={() => setFocusedField("date")}
                onBlur={() => setFocusedField(null)}
                InputLabelProps={{
                  shrink:
                    focusedField === "date" || Boolean(formData.date),
                }}
                inputProps={{
                  min: minimumDate,
                  "aria-label": "Preferred date",
                }}
                required
                className={
                  focusedField === "date" || formData.date
                    ? "date-time-active"
                    : "date-time-inactive"
                }
              />
            </Box>

            {/* Preferred Time */}

            <Box className="appointment-date-field">
              <TextField
                fullWidth
                label="Preferred time"
                name="time"
                type="time"
                value={formData.time}
                onChange={handleChange}
                onFocus={() => setFocusedField("time")}
                onBlur={() => setFocusedField(null)}
                InputLabelProps={{
                  shrink:
                    focusedField === "time" || Boolean(formData.time),
                }}
                inputProps={{
                  "aria-label": "Preferred time",
                }}
                required
                className={
                  focusedField === "time" || formData.time
                    ? "date-time-active"
                    : "date-time-inactive"
                }
              />
            </Box>

            {/* Message */}

            <TextField
              fullWidth
              multiline
              rows={4}
              label="Message"
              name="message"
              value={formData.message}
              onChange={handleChange}
            />

            {/* Submit Button */}

            <Button
              type="submit"
              variant="contained"
              className="appointment-submit-button"
            >
              Send Request
            </Button>

          </Box>
        </Box>

        {/* Existing Appointments */}

        <Box className="appointment-card existing-appointments">
          <Typography
            variant="h5"
            className="appointment-section-title"
          >
            Existing Appointments
          </Typography>

          {appointments.length > 0 ? (
            <div className="appointment-table-wrap">
              <table className="appointment-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Academy name</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {appointments.map((appointment, index) => (
                    <tr
                      key={`${appointment.date}-${appointment.time}-${index}`}
                    >
                      <td>{formatDate(appointment.date)}</td>
                      <td>{formatTime(appointment.time)}</td>
                      <td>{appointment.academy}</td>
                      <td>
                        <span
                          className={`appointment-status ${appointment.status
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                        >
                          {appointment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Typography className="no-appointments">
              No appointments found.
            </Typography>
          )}
        </Box>

      </main>

      <StudentFooter />
    </div>
  );
}

export default Appointments;
