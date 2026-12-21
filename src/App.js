
import './App.css';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './Routers/AppRoutes';
import ScrollToTop from './Components/ScrollToTop';
import "./Assets/Css/Common.css";
import "./Assets/Css/Home.css";
import "./Assets/Css/FAQ.css";
import "./Assets/Css/PrivacyPolicy.css";
import "./Assets/Css/QuickEnquiry.css";
import "./Assets/Css/TermsAndCondition.css";
import "./Assets/Css/About.css";
import "./Assets/Css/Academies.css";
import "./Assets/Css/AcademiesDetails.css";
import "./Assets/Css/Contact.css";
import "./Assets/Css/DanceStyle.css";
import "./Assets/Css/Events.css";
import "./Assets/Css/Login.css";
import "./Assets/Css/ForgetPassword.css";
import "./Assets/Css/StudentCss/register.css";
import "./Assets/Css/AcademyCss/register.css";
import "./Assets/Css/StudentCss/StudentPortal.css";
import "./Assets/Css/StudentCss/Dashboard.css";
import "./Assets/Css/StudentCss/Academies.css";
import "./Assets/Css/StudentCss/AcademiesDetail.css";
import "./Assets/Css/StudentCss/Applications.css";
import "./Assets/Css/StudentCss/Apply.css";
import "./Assets/Css/StudentCss/Appointments.css";
import "./Assets/Css/StudentCss/DanceStyles.css";
import "./Assets/Css/StudentCss/EditProfile.css";
import "./Assets/Css/StudentCss/Payment.css";
import "./Assets/Css/StudentCss/Profile.css";
import "./Assets/Css/StudentCss/StudentEvents.css";
import "./Assets/Css/StudentCss/EventRegistration.css";
import "./Assets/Css/AcademyCss/Dashboard.css";
import "./Assets/Css/AcademyCss/Applications.css";
import "./Assets/Css/AcademyCss/Appointments.css";
import "./Assets/Css/AcademyCss/Attendance.css";
import "./Assets/Css/AcademyCss/Payments.css";
import "./Assets/Css/AcademyCss/Schedules.css";
import "./Assets/Css/AcademyCss/Students.css";
import "./Assets/Css/AcademyCss/DanceStyles.css";
function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="App">
        <AppRoutes /> 
      </div>
    </BrowserRouter>
    
  );
}

export default App;
