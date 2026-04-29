import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">PC Civil Engineering</h3>
            <p className="text-gray-400">
              Building the future with excellence, trust, and structural integrity. Your partner in commercial and residential construction.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/about" className="hover:text-primary-500 transition-colors">About Us</a></li>
              <li><a href="/services" className="hover:text-primary-500 transition-colors">Services</a></li>
              <li><a href="/projects" className="hover:text-primary-500 transition-colors">Projects</a></li>
              <li><a href="/contact" className="hover:text-primary-500 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Info</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary-500 shrink-0" />
                <span>25, Bhagat Singh Marg, Malganj, Indore, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary-500 shrink-0" />
                <span>+91 7869832400</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary-500 shrink-0" />
                <span>prathamchouhan41@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Pratham Chouhan Civil Engineering. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
