import React from "react";
import { Facebook, Twitter, Instagram, Mail } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-ui-3 text-text-dark py-6 px-6 md:px-20">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
        {/* Logo and Description */}
        <div className="flex flex-col items-center md:items-start">
          <h1 className="text-2xl font-bold">Agriscan</h1>
          <p className="text-sm mt-2 text-center md:text-left">
            Revolutionizing agriculture with AI-powered insights. <br />Monitor, analyze, and optimize your farming practices with ease.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start">
          <h2 className="text-lg font-bold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li>
              <Link href="/mission" className="hover:text-accent-4 transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/features" className="hover:text-accent-4 transition">
                Features
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Information
        <div className="flex flex-col items-center md:items-start">
          <h2 className="text-lg font-bold mb-4">Contact Us</h2>
          <p className="text-sm">Email: support@agriscan.com</p>
          <p className="text-sm">Phone: +1 (555) 123-4567</p>
          <p className="text-sm">Address: 123 Farm Lane, AgriCity, USA</p>
        </div> */}
        <div>

        </div>
        {/* Social Media Links
        <div className="flex flex-col items-center md:items-start">
          <h2 className="text-lg font-bold mb-4">Follow Us</h2>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-4 transition">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-4 transition">
              <Twitter className="w-6 h-6" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-4 transition">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="mailto:support@agriscan.com" className="hover:text-accent-4 transition">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div> */}
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 text-center text-sm text-text-dark">
        © {new Date().getFullYear()} Agriscan. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;