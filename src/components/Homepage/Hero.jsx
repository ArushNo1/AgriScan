import Link from "next/link";
import React from "react";

//https://www.relume.io/app/project/P1823379_uXfThdnvj4ij3hdVE3G-Ag8IeN3a-x0PYmgu95f91nQ#mode=wireframe
const Hero = () => {
  return (
    <div className="relative h-[calc(100vh-var(--navbar-height))] w-full bg-black">
      <div className="absolute inset-0 bg-[url('/samplefield.jpg')] bg-cover bg-center opacity-40" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-white text-5xl font-bold mb-6">
          Welcome to{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-l from-accent-4 to-accent-2">
            AgriScan
          </span>
          !
        </h1>
        <h2 className="text-3xl md:text-2xl font-semibold text-white mb-4">
          Revolutionizing Agriculture with AI
        </h2>
        <h3 className="text-lg md:text-xl text-white max-w-xl">
          Upload aerial images of your land and watch as our AI analyzes the
          data to give you tailored advice on how to optimize your farming
          practices.
        </h3>
        <div>
          <Link href="/upload">
            <button className="mt-6 bg-gradient-to-l from-accent-4 to-accent-2 text-white font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
              Get Started
            </button>
          </Link>
          <Link href="/features">
            <button className="mt-6 ml-4 bg-white text-text-dark font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
              Learn More
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
