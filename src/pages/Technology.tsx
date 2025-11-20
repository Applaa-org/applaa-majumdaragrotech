"use client";
import * as React from "react";
import Header from "@/components/Header";
import TechnologySection from "@/components/TechnologySection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Footer from "@/components/Footer";

const TechnologyPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-100">
      <Header />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Our AI Technology
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how our state-of-the-art AI tools are transforming agriculture for potatoes, paddy, maize, and beyond.
            </p>
          </div>

          <TechnologySection />

          <div className="grid md:grid-cols-2 gap-12 mt-16">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl">How It Works</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-4 text-gray-700">
                  <li>1. Data Collection: Sensors, drones, and satellites gather real-time farm data.</li>
                  <li>2. AI Analysis: Machine learning models process data for insights on crops like potatoes and maize.</li>
                  <li>3. Actionable Recommendations: Farmers receive alerts and plans via our intuitive app.</li>
                  <li>4. Continuous Learning: Our AI improves with each farm's data for personalized results.</li>
                </ol>
              </CardContent>
            </Card>
            <div>
              <img src="https://picsum.photos/600/400?random=10" alt="AI Dashboard" className="rounded-lg shadow-xl w-full" />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default TechnologyPage;