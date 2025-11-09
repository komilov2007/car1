import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import CarSection from './CarSection';
import Testimonial from './Testimonial';
import Footer from './Footer';
import Brands from './Brands';
import ServiceSection from './Services';
import SafetySection from './Safety';

export default function Home() {
  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      <Navbar />
      <Hero />
      <CarSection />
      <Testimonial />
      <Brands />
      <ServiceSection />
      <SafetySection />
      <Footer />
    </div>
  );
}
