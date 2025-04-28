import React from "react";
import { Box, Upload, BarChart } from "lucide-react";
import Link from "next/link";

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

export default Section3;
