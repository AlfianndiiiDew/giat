"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import Testimonial from '@/components/Testimonial';
import PricingSection from '@/components/PricingSection';
import Footer from '@/components/Footer';
import vercelLogo from '../../public/vercel.svg';

const testimonials = [
    {
      img: vercelLogo,
      quote: "The ability to capture responses is a game-changer. If a user gets tired of the sign up and leaves, that data is still persisted. Additionally, it's great to select between formats.",
      name: 'Jessie J',
      role: 'Acme LTD'
    },
    {
      img: vercelLogo,
      quote: "Having the power to capture user feedback is revolutionary. Even if a participant abandons the sign-up process midway, their valuable input remains intact.",
      name: 'Nick V',
      role: 'Malika Inc.'
    },
    {
      img: vercelLogo,
      quote: "The functionality to capture responses is a true game-changer. Even if a user becomes fatigued during sign-up and abandons the process, their information remains stored.",
      name: 'Amelia W',
      role: 'Panda AI'
    }
  ]

  

const LandingPage = () => {
      const onLogin = () => console.log("login");
  const onSignup = () => console.log("signup");
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onLogin={onLogin} onSignup={onSignup} />
      <HeroSection onSignup={onSignup} />
      <FeaturesSection />
      <HowItWorksSection />
      <Testimonial testimonials={testimonials} />
      <PricingSection onSignup={onSignup} />
      <Footer />
    </div>
  );
};

export default LandingPage;
