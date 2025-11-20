"use client";
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Satellite, Droplets, Bug } from "lucide-react";

const techFeatures = [
  {
    icon: Brain,
    title: "AI Predictive Analytics",
    description: "Forecast crop yields and market trends using machine learning models trained on vast agricultural datasets."
  },
  {
    icon: Satellite,
    title: "Satellite & Drone Monitoring",
    description: "Real-time field surveillance with AI-powered image analysis for precise crop health assessment."
  },
  {
    icon: Droplets,
    title: "Smart Irrigation",
    description: "Automated water management systems that optimize usage based on weather data and soil sensors."
  },
  {
    icon: Bug,
    title: "Pest Detection AI",
    description: "Computer vision tools to identify and mitigate pests early, reducing the need for chemicals."
  }
];

export default function TechnologySection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Our Cutting-Edge Technology
          </h2>
          <p className="text-xl text-gray-600">
            Powered by the latest AI innovations for smarter farming.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techFeatures.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white/80 backdrop-blur-sm text-center">
              <CardHeader>
                <feature.icon className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}