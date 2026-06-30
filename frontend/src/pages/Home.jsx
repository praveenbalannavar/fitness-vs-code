import React from 'react';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import DashboardPreview from '../components/landing/DashboardPreview';
import AIExerciseSection from '../components/landing/AIExerciseSection';
import Testimonials from '../components/landing/Testimonials';
import PricingSection from '../components/landing/PricingSection';
import Footer from '../components/landing/Footer';
import Chatbot from '../components/landing/Chatbot';

const Home = () => {
  return (
    <div className="bg-dark-950 min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <DashboardPreview />
      <AIExerciseSection />
      <Testimonials />
      <PricingSection />
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Home;

