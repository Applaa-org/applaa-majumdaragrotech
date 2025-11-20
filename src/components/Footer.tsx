"use client";
import * as React from "react";
import { MadeWithApplaa } from "@/components/made-with-applaa";
import { Facebook, Twitter, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-green-800 to-blue-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-green-300 to-blue-300 bg-clip-text text-transparent">
              Majumdar AgroTech
            </h3>
            <p className="text-gray-300">
              Innovating agriculture with AI for a sustainable future.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/about" className="hover:text-white">About</a></li>
              <li><a href="/services" className="hover:text-white">Services</a></li>
              <li><a href="/technology" className="hover:text-white">Technology</a></li>
              <li><a href="/contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <div className="flex space-x-4 mb-4">
              <Button variant="ghost" size="icon" asChild>
                <a href="#" className="text-white hover:text-gray-300"><Facebook className="h-5 w-5" /></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" className="text-white hover:text-gray-300"><Twitter className="h-5 w-5" /></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" className="text-white hover:text-gray-300"><Linkedin className="h-5 w-5" /></a>
              </Button>
            </div>
            <p className="text-sm text-gray-300">Email: info@majumdaragrotech.com | Phone: +91-123-456-7890</p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center">
          <MadeWithApplaa />
        </div>
      </div>
    </footer>
  );
}