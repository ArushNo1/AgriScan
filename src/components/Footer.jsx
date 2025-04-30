"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Footer = () => {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Local state for login status

  // Check login status on the client side
  useEffect(() => {
    if (typeof window !== "undefined") {
      const loggedIn = localStorage.getItem("isLoggedIn") === "true";
      setIsLoggedIn(loggedIn);
    }
  }, []);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("isLoggedIn");
    }
    setIsLoggedIn(false); // Update local state
    router.push("/");
  };

  return (
    <footer className="bg-ui-3 text-text-dark py-6 px-6 md:px-20">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
        {/* Logo and Description */}
        <div className="flex flex-col items-center md:items-start">
          <h1 className="text-2xl font-bold">Agriscan</h1>
          <p className="text-sm mt-2 text-center md:text-left">
            Revolutionizing agriculture with AI-powered insights. <br />
            Monitor, analyze, and optimize your farming practices with ease.
          </p>
        </div>

        {/* Quick Links */}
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

        {/* Login/Logout Button */}
        <div className="flex flex-col items-center md:items-start">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 opacity-80 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition duration-300"
            >
              Log Out
            </button>
          ) : (
            <Link
              href="/login"
              className="bg-accent-2 text-white font-bold py-2 px-4 rounded-lg hover:scale-105 transition duration-300"
            >
              Log In
            </Link>
          )}
        </div>
      </div>

      <div className="mt-10 text-center text-sm text-text-dark">
        © {new Date().getFullYear()} Agriscan. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;