"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn === "true") {
      router.push("/dashboard");
    }
  }, [router]);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Simulate password validation with an environment variable
    const validPassword = process.env.NEXT_PUBLIC_APP_PASSWORD; // Replace with your environment variable
    if (password === validPassword) {
      setTimeout(() => {
        setIsLoading(false);
        localStorage.setItem("isLoggedIn", "true"); // Save login state
        router.push("/dashboard");
      }, 1000); // Simulate loading delay
    } else {
      setTimeout(() => {
        setIsLoading(false);
        setError("Invalid username or password. Please try again.");
      }, 1000); // Simulate loading delay
    }
  };

  return (
    <motion.div
      className="flex items-center justify-center min-h-screen bg-bg-1"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-3xl font-bold text-center text-accent-2 mb-6">
          Welcome Back
        </h1>
        <p className="text-center text-text-light mb-6">
          Please log in to access your dashboard.
        </p>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-text-dark"
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full mt-1 px-4 py-2 border border-ui-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-2"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-text-dark"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full mt-1 px-4 py-2 border border-ui-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-2"
            />
          </div>
          {error && (
            <motion.p
              className="text-sm text-red-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {error}
            </motion.p>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-2 px-4 text-white font-bold rounded-lg bg-gradient-to-l from-accent-2 to-accent-4 hover:scale-105 transition duration-300 ease-in-out ${
              isLoading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {isLoading ? "Logging in..." : "Log In"}
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default LoginPage;