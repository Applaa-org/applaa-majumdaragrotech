"use client";
import * as React from "react";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Footer from "@/components/Footer";
import { Users, Award, Globe } from "lucide-react";

const teamMembers = [
  { name: "Dr. Rajesh Majumdar", role: "Founder & AI Specialist", bio: "PhD in Agricultural AI with 15+ years in crop optimization." },
  { name: "Priya Singh", role: "Agronomist Lead", bio: "Expert in sustainable farming practices for Indian crops." },
  { name: "Amit Kumar", role: "Tech Developer", bio: "Full-stack engineer focusing on AI integrations for agriculture." }
];

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-100">
      <Header />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              About Majumdar AgroTech
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pioneering AI-driven agriculture to empower farmers with intelligent tools for better harvests and sustainable practices.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Established in 2015, Majumdar AgroTech was born from a passion for blending technology with traditional farming. 
                We specialize in AI solutions tailored for key Indian crops like potatoes, paddy, and maize, helping farmers overcome challenges 
                such as climate variability and resource scarcity. Our mission is to make advanced tech accessible, increasing productivity 
                by 25-40% while promoting eco-friendly methods.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-8">
                <Card className="border-0 bg-white/80">
                  <CardHeader className="text-center">
                    <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <CardTitle className="text-sm">50+ Farmers Served</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="border-0 bg-white/80">
                  <CardHeader className="text-center">
                    <Award className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <CardTitle className="text-sm">Award-Winning Tech</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="border-0 bg-white/80">
                  <CardHeader className="text-center">
                    <Globe className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <CardTitle className="text-sm">Global Reach</CardTitle>
                  </CardHeader>
                </Card>
              </div>
            </div>
            <div>
              <img src="https://picsum.photos/600/400?random=9" alt="Team" className="rounded-lg shadow-xl w-full" />
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Team</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-xl">{member.name}</CardTitle>
                    <p className="text-green-600 font-semibold">{member.role}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Index;