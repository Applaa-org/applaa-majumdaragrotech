"use client";
import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { services as defaultServices, type Service } from "@/data/services";
import { Badge } from "@/components/ui/badge";

interface ServicesGridProps {
  services?: Service[];
}

export default function ServicesGrid({ services = defaultServices }: ServicesGridProps) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Our AI-Enhanced Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Revolutionizing farming for potatoes, paddy, maize, and more with cutting-edge AI technology.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <img src={service.image} alt={service.title} className="w-full h-48 object-cover rounded-lg mb-4" />
                <Badge className="bg-green-100 text-green-800">{service.category}</Badge>
                <CardTitle className="text-2xl font-bold mt-2">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 mb-4">{service.description}</CardDescription>
                <div className="flex flex-wrap gap-2">
                  {service.benefits.map((benefit, index) => (
                    <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">
                      {benefit}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}