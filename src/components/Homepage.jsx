"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import { Box, Upload, BarChart } from "lucide-react";
import { motion } from "framer-motion";

// Hero Section
const Hero = () => {
  return (
    <motion.div
      className="relative h-[calc(100vh-var(--navbar-height))] w-full bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="absolute inset-0 bg-[url('/samplefield.jpg')] bg-cover bg-center opacity-40" />
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h1
          className="text-white text-5xl font-bold mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Welcome to{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-l from-accent-4 to-accent-2">
            AgriScan
          </span>
          !
        </motion.h1>
        <motion.h2
          className="text-3xl md:text-2xl font-semibold text-white mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Revolutionizing Agriculture with AI
        </motion.h2>
        <motion.h3
          className="text-lg md:text-xl text-white max-w-xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Upload aerial images of your land and watch as our AI analyzes the
          data to give you tailored advice on how to optimize your farming
          practices.
        </motion.h3>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Link href="/upload">
            <motion.button
              className="mt-6 bg-gradient-to-l from-accent-4 to-accent-2 text-white font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
            </motion.button>
          </Link>
          <Link href="/features">
            <motion.button
              className="mt-6 ml-4 bg-white text-text-dark font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

// Section 2
const Section2 = () => {
  return (
    <motion.div
      className="bg-bg-1 flex flex-col items-center w-screen h-[var(--screen-height)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="flex flex-row items-center justify-center py-20 px-20 gap-20 h-full">
        <motion.div
          className="bg-ui-3 py-4 flex-1 flex flex-col h-full items-center justify-center rounded-2xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h1 className="text-4xl font-bold text-left mx-20">
            Transform Your Farming with Advanced AI Technology
          </h1>
          <p className="text-lg text-left mx-20 mt-4">
            Our platform empowers you to monitor crop health efficiently. By
            leveraging AI, you can quickly identify issues and optimize your
            land management.
          </p>
          <div className="flex flex-row items-start w-full px-20">
            <Link href="/upload" passHref>
              <button className="mt-6 bg-gradient-to-l from-accent-4 to-accent-2 text-white font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
                Get Started
              </button>
            </Link>
            <Link href="/features" passHref>
              <button className="mt-6 ml-4 bg-white text-text-dark font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
                Learn More
              </button>
            </Link>
          </div>
        </motion.div>
        <motion.div
          className="relative flex-1 h-full rounded-2xl overflow-hidden flex flex-col border-4 border-ui-2"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="relative flex-1">
            <Image
              src="/demoimage.jpg"
              alt="Sample Field"
              fill
              className="object-cover"
            />
          </div>
          <p className="text-center text-sm text-text-light bg-white py-2">
            This image is a sample field suffering from drydown.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

const Section3 = () => {
  return (
    <div className="h-[var(--screen-height)] bg-beige bg-bg-4 flex flex-col items-center py-20 px-10 md:px-20">
      {/* Title and Description */}
      <div className="flex flex-col items-center justify-center px-4 md:px-72">
        <h1 className="text-4xl font-bold text-center text-black">
          Effortless Image Upload and Insightful Analysis
        </h1>
        <p className="text-lg text-center mt-4 text-emerald-950">
          Upload your aerial images easily, and let our AI do the heavy lifting.
          Our platform provides you with actionable insights to enhance your
          farming practices.
        </p>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 w-full max-w-5xl">
        <div className="flex flex-col items-center text-center p-6 bg-gray-200 rounded-lg shadow-md">
          <Upload className="w-12 h-12 text-orange-2 mb-4" />
          <h3 className="text-xl font-bold text-accent-2">
            From Upload To Instant Insights
          </h3>
          <p className="text-sm mt-2 text-accent-1">
            Recieve immediate feedback on crop health and field management.
          </p>
        </div>
        <div className="flex flex-col items-center text-center p-6 bg-gray-200 rounded-lg shadow-md">
          <BarChart className="w-12 h-12 text-green-3 mb-4" />
          <h3 className="text-xl font-bold text-accent-2">
            Real-Time Problem Detection and Solution
          </h3>
          <p className="text-sm mt-2 text-accent-1">
            Identify issues like weeds and dryness instantly.
          </p>
        </div>
        <div className="flex flex-col items-center text-center p-6 bg-gray-200 rounded-lg shadow-md">
          <Box className="w-12 h-12 text-gamboge mb-4" />
          <h3 className="text-xl font-bold text-accent-2">
            Track Progress and Optimize Your Land
          </h3>
          <p className="text-sm mt-2 text-accent-1">
            Make significant improvements and informed decisions.
          </p>
        </div>
      </div>

      {/* Call-to-Action Buttons */}
      <div className="flex flex-row items-center justify-center w-full py-10">
        <Link href="/upload" passHref>
          <button className="bg-gradient-to-l from-accent-2 to-accent-4 text-white font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
            Get Started
          </button>
        </Link>
        <Link href="/features" passHref>
          <button className="ml-4 bg-white text-black font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
            Learn More
          </button>
        </Link>
      </div>
    </div>
  );
};


const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubscribed(true); // Show the confirmation message
  };

  return (
    <div className="bg-bg-1 py-36 px-6 md:px-20 flex flex-col items-center text-center rounded-lg shadow-lg">
      {!subscribed ? (
        <>
          <h2 className="text-3xl font-bold text-text-dark mb-4">
            Stay Updated with Agriscan
          </h2>
          <p className="text-lg text-text-light mb-8">
            Subscribe to our newsletter to receive the latest updates, tips, and
            insights about modern farming and AI technology.
          </p>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col md:flex-row items-center w-full max-w-2xl gap-4"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 py-3 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-4"
            />
            <button
              type="submit"
              className="bg-gradient-to-l from-accent-4 to-accent-2 text-white font-bold py-3 px-6 rounded-lg hover:scale-105 transition duration-300 ease-in-out"
            >
              Subscribe
            </button>
          </form>
        </>
      ) : (
        <ConfirmationMessage email={email} />
      )}
    </div>
  );
};

const ConfirmationMessage = ({ email }) => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-text-dark mb-4">
        Thank You for Subscribing!
      </h2>
      <p className="text-lg text-text-light">
        You have successfully subscribed with the email: <strong>{email}</strong>
      </p>
    </div>
  );
};

export default function Homepage() {
  return (
    <div>
      <Hero />
      <Section2 />
      <Section3 />
      <Newsletter />
    </div>
  );
}