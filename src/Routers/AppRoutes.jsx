import React from "react";
import { Route, Routes } from "react-router-dom";
import Homepage from "../Pages/Homepage";
import Aboutpage from "../Pages/Aboutpage";

import PublicPrivacyPolicy from "../Pages/PublicPrivacyPolicy";
import PublicQuickEnquiry from "../Pages/PublicQuickEnquiry";

import Academies from "../Pages/Academies";
import AcademyDetails from "../Pages/AcademiesDetail";

import DanceStyles from "../Pages/DanceStyle";
import Events from "../Pages/Events";
import Login from "../Pages/Login";
import ForgotPassword from "../Pages/ForgetPassword";
import StudentRegister from "../Pages/Student/register";
import AcademyRegister from "../Pages/Academy/register";
import Dashboard from "../Pages/Student/Dashboard";
import Academy from "../Pages/Student/Academy";
import NrityaKalaDetail from "../Pages/Student/NrityaKalaDetails";
import Applications from "../Pages/Student/Application";
import Apply from "../Pages/Student/Apply";
import Appointments from "../Pages/Student/Appointments";
import DanceStyle from "../Pages/Student/DanceStyles";
import EditProfile from "../Pages/Student/EditProfile";
import Payments from "../Pages/Student/Payment";
import StudentProfile from "../Pages/Student/Profile";
import AcademyDashboard from "../Pages/Academy/Dashboard";
import AcademyApplications from "../Pages/Academy/Applications";
import AcademyAppointments from "../Pages/Academy/Appointments";
import AcademyAttendance from "../Pages/Academy/Attendance";
import AcademyPayments from "../Pages/Academy/Payment";
import AcademySchedules from "../Pages/Academy/Schedules";
import AcademyStudents from "../Pages/Academy/Students";
import AcademyDanceStyles from "../Pages/Academy/DanceStyles";
import RhythmRootsDetail from "../Pages/Student/RhythmRootsDetail";
import LasyaCentreDetail from "../Pages/Student/LasyaCentreDetail";
import StudentEvents from "../Pages/Student/StudentEvents";
import EventRegistration from "../Pages/Student/EventRegistration";
import StudentContact from "../Pages/Student/StudentContact";
import PublicContact from "../Pages/PublicContact";
import AcademyContact from "../Pages/Academy/AcademyContact";
import PublicFAQ from "../Pages/PublicFAQ";
import PublicTermsAndConditions from "../Pages/Public T&C";
import StudentTermsAndConditions from "../Pages/Student/StudentT&C";
import AcademyFAQ from "../Pages/Academy/AcademyFAQ";
import StudentFAQ from "../Pages/Student/StudentFAQ";
import AcademyTermsAndConditions from "../Pages/Academy/AcademyT&C";
import StudentPrivacyPolicy from "../Pages/Student/StudentPrivacyPolicy";
import AcademyPrivacyPolicy from "../Pages/Academy/AcademyPrivacyPolicy";
import StudentQuickEnquiry from "../Pages/Student/StudentQuickEnquiry";
import AcademyQuickEnquiry from "../Pages/Academy/AcademyQuickEnquiry";
function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element = {<Homepage />} /> 
            <Route path="/about" element = {<Aboutpage />} />
            <Route path = "/faq" element = {<PublicFAQ />} />
            <Route path="/privacy-policy" element = {<PublicPrivacyPolicy />} />
            <Route path="/quick-enquiry" element = {<PublicQuickEnquiry />} />
           <Route path = "terms-and-conditions" element = {<PublicTermsAndConditions />} />
            <Route path="/about" element = {<Aboutpage />} />
            <Route path="/academies" element ={<Academies />} />
            <Route path = "/academies/:id" element = {<AcademyDetails/>} />
            <Route path = "/contact" element = {<PublicContact  />} />
            <Route path = "/dance-styles" element = {<DanceStyles />} />
            <Route path = "/events" element = {<Events />} />  
            <Route path = "/login" element = {<Login />} />
            <Route path = "/forget-password" element = {<ForgotPassword />  } />
            <Route path = "/student/register" element = {<StudentRegister />} />
            <Route path="/academy/register" element ={<AcademyRegister />} />
            <Route path = "/student/dashboard" element = {<Dashboard />} />
            <Route path ="/student/academies" element = {<Academy /> } />
           <Route path = "/student/nritya-kala-details" element = {<NrityaKalaDetail />} />
           <Route path = "/student/rhythm-roots-details" element = {<RhythmRootsDetail />} />
           <Route path = "/student/lasya-centre-details" element = {<LasyaCentreDetail />} />
           <Route path = "/student/applications" element = {<Applications />} />
            <Route path = "/student/apply" element = {<Apply />} />
            <Route path = "/student/appointments" element = {<Appointments />} />
            <Route path = "/student/dance-styles"element = {<DanceStyle />} />
            <Route path="/student/edit-profile" element = {<EditProfile />} />
            <Route path = "/student/payment" element = {<Payments />} />
            <Route path = "/student/profile" element = {<StudentProfile />} />
            <Route path = "/student/events" element = {<StudentEvents />} />
            <Route path ="/student/event-registration" element ={<EventRegistration />} />
            <Route path = "/academy/dashboard" element = {<AcademyDashboard />} />
            <Route path = "/academy/applications" element = {<AcademyApplications />} />
            <Route path = "/academy/appointments" element={<AcademyAppointments />} />
            <Route path = "/academy/attendance" element = {<AcademyAttendance   />} />
            <Route path = "/academy/payments" element = {<AcademyPayments   />} />
            <Route path = "/academy/schedules" element={<AcademySchedules />} />
            <Route path = "/academy/students" element = {<AcademyStudents />} />
            <Route path = "academy/dance-styles" element = {<AcademyDanceStyles />} />
            {/* STUDENT HELP & SUPPORT */}
            <Route path = "/student/contact" element = {<StudentContact />} />
            <Route path="/student/quick-enquiry" element={<StudentQuickEnquiry />} />
            <Route path="/student/faq" element={<StudentFAQ />} />
            <Route path="/student/terms-and-conditions" element={<StudentTermsAndConditions />} />
            <Route path="/student/privacy-policy" element={<StudentPrivacyPolicy />} />

            {/* ACADEMY HELP & SUPPORT */}
            <Route path = "/academy/contact" element = {<AcademyContact />} />
            <Route path="/academy/quick-enquiry" element={<AcademyQuickEnquiry />} />
            <Route path="/academy/faq" element={<AcademyFAQ />} />
            <Route path="/academy/terms-and-conditions" element={<AcademyTermsAndConditions />} />
            <Route path="/academy/privacy-policy" element={<AcademyPrivacyPolicy />} />
        </Routes>
    );
}
export default AppRoutes;