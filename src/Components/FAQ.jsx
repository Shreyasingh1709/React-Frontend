import React, { useState } from "react";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Link
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useLocation, Link as RouterLink } from "react-router-dom";
import "../Assets/Css/FAQ.css";

const FAQ = () => {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();

  // Identify the current section
  const pagePrefix = location.pathname.startsWith("/student/")
    ? "/student"
    : location.pathname.startsWith("/academy/")
    ? "/academy"
    : "";

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const faqGroups = [
    {
      title: "For dancers and students",
      id: "dancers-heading",
      questions: [
        {
          question: "How do I find a dance academy?",
          answer: (
            <>
              Visit <Link component={RouterLink} to="/academies">Explore Academies</Link> to browse studios, locations, and dance styles.
            </>
          )
        },
        {
          question: "Can I explore different dance styles before choosing a class?",
          answer: (
            <>
              Browse the <Link component={RouterLink} to="/dance-styles">Dance Styles</Link> page to learn about the styles available on Taalora.
            </>
          )
        },
        {
          question: "How do I apply to an academy or request an appointment?",
          answer: (
            <>
              Create a student account to get started. You can then use your student area to manage applications and appointment requests.
            </>
          )
        },
        {
          question: "Can I pay for classes through Taalora?",
          answer: (
            <>
              Taalora includes payment tracking for participating academies. Contact your academy to confirm its payment options and fees.
            </>
          )
        }
      ]
    },
    {
      title: "For dance academies",
      id: "academies-heading",
      questions: [
        {
          question: "How can my academy join Taalora?",
          answer: (
            <>
              Use the academy registration option from <Link component={RouterLink} to="/">Home</Link> to get started.
            </>
          )
        },
        {
          question: "What can an academy manage on Taalora?",
          answer: (
            <>
              Academies can organise student records, applications, appointments, schedules, attendance, and payment records.
            </>
          )
        },
        {
          question: "Where can I ask a question that isn't answered here?",
          answer: (
            <>
              Send us a{" "}
              <Link component={RouterLink} to={`${pagePrefix}/quick-enquiry`}>
                quick enquiry
              </Link>{" "}
              or visit the{" "}
              <Link component={RouterLink} to={`${pagePrefix}/contact`}>
                Contact
              </Link>{" "}
              page.
            </>
          )
        }
      ]
    }
  ];

  return (
    <Box component="main" className="faq-page">
      <Box className="page-header">
        <Typography
          variant="h1"
          component="h1"
          className="faq-main-title"
        >
          Frequently Asked Questions
        </Typography>

        <Typography component="p" className="page-lead">
          Find quick answers about learning dance and managing an academy with Taalora.
        </Typography>
      </Box>

      <Box className="faq-content">
        {faqGroups.map((group, groupIndex) => (
          <Box
            component="section"
            className="faq-group"
            key={group.id}
            aria-labelledby={group.id}
          >
            <Typography
              variant="h2"
              component="h2"
              className="faq-group-title"
              id={group.id}
            >
              {group.title}
            </Typography>

            <Box className="faq-accordion-list">
              {group.questions.map((item, index) => {
                const panel = `${groupIndex}-${index}`;

                return (
                  <Accordion
                    key={panel}
                    className="faq-accordion"
                    expanded={expanded === panel}
                    onChange={handleChange(panel)}
                    disableGutters
                  >
                    <AccordionSummary
                      className="faq-accordion-summary"
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls={`${panel}-content`}
                      id={`${panel}-header`}
                    >
                      <Typography className="faq-question">
                        {item.question}
                      </Typography>
                    </AccordionSummary>

                    <AccordionDetails
                      className="faq-accordion-details"
                      id={`${panel}-content`}
                    >
                      <Typography component="div" className="faq-answer">
                        {item.answer}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                );
              })}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default FAQ;