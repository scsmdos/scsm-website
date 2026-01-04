import React from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import InfoCards from './components/InfoCards';
import WelcomeSection from './components/WelcomeSection';
import ContactNoticeSection from './components/ContactNoticeSection';
import CourseSection from './components/CourseSection';
import WhyChooseUs from './components/WhyChooseUs';
import TestimonialsSection from './components/TestimonialsSection';
import GallerySection from './components/GallerySection';
import Footer from './components/Footer';

const App = () => {
  React.useEffect(() => {
    document.title = "SCSM | Best IT & Computer Training Center in Dehri on Sone";
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <HeroSlider />
      <InfoCards />
      <WelcomeSection />
      <ContactNoticeSection />
      <CourseSection />
      <WhyChooseUs />
      <GallerySection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}

export default App;