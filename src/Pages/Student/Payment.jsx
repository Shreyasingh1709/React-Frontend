
import React from "react";
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import StudentNavbar from "../../Components/StudentNavbar";
import StudentFooter from "../../Components/StudentFooter";
import "../../Assets/Css/StudentCss/Payment.css";

const paymentHistory = [
  {
    academy: "Nritya Kala Academy",
    description: "August Kathak class fee",
    amount: "₹2,500",
    date: "3 August 2026",
    status: "Paid",
  },
  {
    academy: "Lasya Dance Centre",
    description: "August Bharatanatyam class fee",
    amount: "₹3,000",
    date: "5 August 2026",
    status: "Paid",
  },
  {
    academy: "Nritya Kala Academy",
    description: "December Kathak class fee",
    amount: "₹2,500",
    date: "Due 15 December 2026",
    status: "Pending",
  },
];

function Payments() {
  return (
    <div className="student-payments-page">
      <StudentNavbar />

      <main className="payments-main">
        <Box className="page-header">
          <Typography component="h1" variant="h4">
            Registration Payment
          </Typography>

          <Typography className="page-lead">
            Review your class fee instructions and recent payment records.
          </Typography>
        </Box>

        {/* Academy Fee Instructions */}
        <Paper className="payment-card" elevation={0}>
          <Typography component="h2" className="payment-section-title">
            Academy Fee
          </Typography>

          <Typography className="payment-description">
            Online payment is not available in this demo. Please contact your
            academy for payment instructions. No payment is processed or saved
            on this page.
          </Typography>
        </Paper>

        {/* Payment History */}
        <Paper className="payment-card" elevation={0}>
          <Typography component="h2" className="payment-section-title">
            Payment History
          </Typography>

          <Typography className="payment-description">
            These are sample records only.
          </Typography>

          <TableContainer className="payment-table-wrap">
            <Table className="payment-table">
              <TableHead>
                <TableRow>
                  <TableCell>Academy name</TableCell>
                  <TableCell>Payment description</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Payment date</TableCell>
                  <TableCell>Payment status</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {paymentHistory.map((payment, index) => (
                  <TableRow key={index}>
                    <TableCell>{payment.academy}</TableCell>
                    <TableCell>{payment.description}</TableCell>
                    <TableCell>{payment.amount}</TableCell>
                    <TableCell>{payment.date}</TableCell>
                    <TableCell>
                      <span
                        className={`payment-status ${payment.status.toLowerCase()}`}
                      >
                        {payment.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </main>

      <StudentFooter />
    </div>
  );
}

export default Payments;
