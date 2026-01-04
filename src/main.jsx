import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import AboutSCSM from './pages/AboutSCSM.jsx'
import FounderChairman from './pages/FounderChairman.jsx'
import MissionVision from './pages/MissionVision.jsx'
import ITTrainingCenter from './pages/ITTrainingCenter.jsx'
import TypingCenter from './pages/TypingCenter.jsx'
import OnlineAdmission from './pages/OnlineAdmission.jsx'
import OnlineVerification from './pages/OnlineVerification.jsx'
import DownloadAdmitCard from './pages/DownloadAdmitCard.jsx'
import CareerOpenings from './pages/CareerOpenings.jsx'
import ContactUs from './pages/ContactUs.jsx'
import OnlineExam from './pages/OnlineExam.jsx'
import CentreEnquiry from './pages/CentreEnquiry.jsx'
import StudentEnquiry from './pages/StudentEnquiry.jsx'
import CourseDetails from './pages/CourseDetails.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import BackToTop from './components/BackToTop.jsx'
import SecurityManager from './components/SecurityManager.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <BackToTop />
      <SecurityManager />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/about-scsm" element={<AboutSCSM />} />
        <Route path="/founder-chairman" element={<FounderChairman />} />
        <Route path="/mission-vision" element={<MissionVision />} />
        <Route path="/it-training" element={<ITTrainingCenter />} />
        <Route path="/typing-training" element={<TypingCenter />} />
        <Route path="/admission" element={<OnlineAdmission />} />
        <Route path="/verification" element={<OnlineVerification />} />
        <Route path="/download-admit-card" element={<DownloadAdmitCard />} />
        <Route path="/career-openings" element={<CareerOpenings />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/online-exam" element={<OnlineExam />} />
        <Route path="/centre-enquiry" element={<CentreEnquiry />} />
        <Route path="/student-enquiry" element={<StudentEnquiry />} />
        <Route path="/course/:slug" element={<CourseDetails />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
