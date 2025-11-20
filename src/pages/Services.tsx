"use client";
import * as React from "react";
import Header from "@/components/Header";
import ServicesGrid from "@/components/ServicesGrid";
import Footer from "@/components/Footer";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { services, type Service } from "@/data/services";

const categories: string[] = [...new Set(services.map(s => s.category))];

const ServicesPage = () => {
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  const filteredServices: Service[] = selectedCategory === "All" 
    ? services 
    : services.filter(s => s.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-100">
      <Header />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Our Services
            </h1>
            <p className="text-xl text-gray-600">
              Comprehensive AI solutions for enhanced farming across various crops.
            </p>
          </div>

          <div className="mb-8 text-center">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px] mx-auto">
                <SelectValue placeholder="Filter by Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Categories</SelectItem>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <ServicesGrid services={filteredServices} />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ServicesPage;