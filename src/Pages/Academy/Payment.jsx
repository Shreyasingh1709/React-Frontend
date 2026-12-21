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
import "../../Assets/Css/AcademyCss/Payments.css";

const paymentRecords = [
  {
    id: 1,
    name: "Riya Mehta",
    feeAmount: "₹2,500",
    dueDate: "15 December 2026",
    paymentDate: "—",
    status: "Pending",
    lateFee: "No late fee",
    totalDue: "₹2,500",
  },
  {
    id: 2,
    name: "Arjun Patel",
    feeAmount: "₹3,000",
    dueDate: "10 August 2026",
    paymentDate: "8 August 2026",
    status: "Paid",
    lateFee: "None",
    totalDue: "₹0",
  },
  {
    id: 3,
    name: "Sana Khan",
    feeAmount: "₹2,500",
    dueDate: "1 August 2026",
    paymentDate: "—",
    status: "Overdue",
    lateFee: "₹100 late fee",
    totalDue: "₹2,600",
  },
];

const AcademyPayments = () => {
  return (
    <Box className="academy-payments-page">
      <AcademyNavbar />

      <Box component="main" className="academy-payments-main">
        <Box className="academy-payments-header">
          <Typography
            variant="h4"
            className="academy-payments-title"
          >
            Student Payment Records
          </Typography>

          <Typography className="academy-payments-description">
            Sample payment information only. No payments are processed here.
          </Typography>
        </Box>

        <TableContainer
          component={Paper}
          className="academy-payments-table-wrap"
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Student Name</TableCell>
                <TableCell>Fee Amount</TableCell>
                <TableCell>Due Date</TableCell>
                <TableCell>Payment Date</TableCell>
                <TableCell>Payment Status</TableCell>
                <TableCell>Late Fee Details</TableCell>
                <TableCell>Total Amount Due</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {paymentRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>{record.name}</TableCell>
                  <TableCell>{record.feeAmount}</TableCell>
                  <TableCell>{record.dueDate}</TableCell>
                  <TableCell>{record.paymentDate}</TableCell>
                  <TableCell>
                    <span
                      className={`academy-payment-status academy-payment-status-${record.status.toLowerCase()}`}
                    >
                      {record.status}
                    </span>
                  </TableCell>
                  <TableCell>{record.lateFee}</TableCell>
                  <TableCell>{record.totalDue}</TableCell>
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

export default AcademyPayments;