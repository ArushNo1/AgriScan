import React from "react";
import { Box } from "lucide-react";

const Section3 = () => {
  return (
    <div className="h-[var(--screen-height)] bg-beige flex flex-col items-center py-20 px-20">
      <div className="flex flex-col items-center justify-center px-72">
        <h1 className="text-4xl font-bold text-center">
          Effortless Image Upload and Insightful Analysis
        </h1>
        <p className="text-lg text-center mt-4">
          Upload your aerial images easily, and let our AI do the heavy lifting.
          Our platform provides you with actionable insights to enhance your
          farming practices.
        </p>
      </div>
      <div className="flex flex-col items-center justify-center pt-10">
        <Box className="" />
      </div>
      <div className="flex flex-row items-center justify-center w-full py-10">
        <button className="bg-gradient-to-l from-orange-2 to-green-4 text-white font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
          Get Started
        </button>
        <button className="ml-4 bg-white text-black font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Section3;
