import React from 'react';
import { Button } from './ui/button';
import { Mail, Twitter, Linkedin, Instagram } from 'lucide-react';
import logo from '../logo.png';

export default function Footer() {
  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/company/agnusmedia/?viewAsMember=true', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/p/DWtmPOiiIRM/?igsh=MWVxeXAyOThlbnB3aw==', label: 'Instagram' }
  ];

  return (
    <footer className="bg-[#161A2C] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          {/* Logo and Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center">
                <img src={logo} alt="Agnus Media Logo" className="w-40 h-14 object-contain" />
              </span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <Mail className="w-5 h-5" />
              <a href="mailto:agnusmediaa@gmail.com" className="hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                agnusmediaa@gmail.com
              </a>
            </div>
            <p className="text-gray-300 text-sm">
              The Strategic Podcast Partner for Venture Capital Firms, AI & B2B Tech Companies and Founders.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="space-y-6 max-w-[200px] flex flex-col items-center text-center">
            <div className="flex flex-col space-y-3">
              <a href="/" className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-2 transform">
                Home
              </a>
              <a href="/services" className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-2 transform">
                Services
              </a>
              <a href="/portfolio" className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-2 transform">
                Portfolio
              </a>
              <a href="/case-studies" className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-2 transform">
                Case Studies
              </a>
              <a href="/resources" className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-2 transform">
                Resources
              </a>
            </div>
          </div>

          {/* Call to Action */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">
              <span className="nalu-heading-gradient">Podcasting</span> Made Easy
            </h3>
            <p className="text-gray-300 text-sm">
              Ready to take your podcast to the next level? Book a free strategy call and let's discuss your goals.
            </p>
          </div>

          {/* Social Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Follow Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-300 hover:text-white transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 Agnus Media. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
} 