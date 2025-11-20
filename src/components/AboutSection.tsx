"use client";
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              About Majumdar AgroTech
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              At Majumdar AgroTech, we harness the power of the latest AI technologies to transform traditional farming into a smart, sustainable practice. 
              Specializing in potatoes, paddy, maize, and a wide range of other crops, our innovative solutions help farmers increase yields, reduce costs, 
              and promote eco-friendly agriculture. Founded by experts in agronomy and AI, we're committed to empowering the next generation of farming.
            </p>
            <ul className="space-y-2 text-gray-600">
              <li>• Over 10 years of agricultural expertise</li>
              <li>• AI integrations with drones, sensors, and satellite data</li>
              <li>• Serving farms across India and beyond</li>
            </ul>
          </div>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                To make advanced AI accessible to every farmer, ensuring food security and environmental sustainability for future generations.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}