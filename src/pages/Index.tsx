"use client";
import * as React from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesGrid from "@/components/ServicesGrid";
import TechnologySection from "@/components/TechnologySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-100">
      <Header />
      <HeroSection
        title="Revolutionize Your Farm with AI"
        subtitle="Majumdar AgroTech uses the latest artificial intelligence to enhance potato, paddy, maize, and multi-crop farming. Boost yields, optimize resources, and ensure sustainability like never before."
        ctaText="Explore Our Solutions"
        image="https://picsum.photos/800/500?random=8"
      />
      <AboutSection />
      <ServicesGrid />
      <TechnologySection />
      <Footer />
    </div>
  );
};

export default Index;