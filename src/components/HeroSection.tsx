"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaText: string;
  image?: string;
}

export default function HeroSection({ title, subtitle, ctaText, image }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-blue-50 to-green-100 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?random=7&blur=2')] bg-cover bg-center opacity-10"></div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-green-600 via-blue-600 to-green-700 bg-clip-text text-transparent">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
          <Button size="lg" className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white px-8 py-4 text-lg font-semibold shadow-lg">
            {ctaText} <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
        {image && (
          <div className="mt-12">
            <img src={image} alt="AI Farming" className="mx-auto rounded-lg shadow-xl max-w-3xl" />
          </div>
        )}
      </div>
    </section>
  );
}