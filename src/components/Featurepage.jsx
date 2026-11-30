import React from "react";
import { FaReact, FaGitAlt, FaFlask, FaUpload } from "react-icons/fa";
import { SiNextdotjs, SiVercel, SiPytorch } from "react-icons/si";
import { IoIosTimer } from "react-icons/io";
import { VscVscode } from "react-icons/vsc";
import Link from "next/link";

const Featurepage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-bg-1 to-bg-2 px-6 py-10">
      <h1 className="text-5xl font-bold mb-6 text-center text-accent-4">
        How Agriscan Works
      </h1>
      <p className="text-lg text-center max-w-3xl mb-8 text-gray-700">
        Agriscan is a revolutionary platform that leverages cutting-edge
        artificial intelligence to empower farmers with actionable insights. By
        analyzing aerial images of farmland, Agriscan provides instant feedback
        to help optimize crop health and maximize yield.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl">
        <div className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
          <FaUpload className="text-accent-1 w-16 h-16 mb-4" />
          <h3 className="text-xl font-bold mb-2 text-accent-2">
            Step 1: Upload Your Image
          </h3>
          <p className="text-sm text-gray-600">
            Start by uploading an aerial image of your farmland. Agriscan
            accepts images from drones, satellites, or other aerial sources. The
            image is then converted into a high-quality PNG format for optimal
            analysis.
          </p>
        </div>
        <div className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
          <FaFlask className="text-accent-4 w-16 h-16 mb-4" />
          <h3 className="text-xl font-bold mb-2 text-accent-2">
            Step 2: AI-Powered Analysis
          </h3>
          <p className="text-sm text-gray-600">
            The image is sent to our Flask-based API, which uses a
            state-of-the-art PyTorch model to classify crop health and detect
            potential issues. The AI model has a vast agricultural knowledge
            set, making it extremely accurate.
          </p>
        </div>
        <div className="flex flex-col items-center text-center bg-white px-6 pb-6 pt-4 rounded-lg shadow-md hover:shadow-lg transition">
          <IoIosTimer className="text-accent-3 w-22 h-22" />
          <h3 className="text-xl font-bold mb-2 text-accent-2">
            Step 3: Instant Results
          </h3>
          <p className="text-sm text-gray-600">
            Within moments, Agriscan provides detailed insights about your
            crops. From identifying stressed areas to recommending resource
            allocation, our platform equips you with the tools to make
            data-driven decisions and improve your yield.
          </p>
        </div>
      </div>
      <p className="text-lg text-center max-w-3xl mt-8 text-gray-700">
        Agriscan is built on a foundation of cutting-edge technology. The AI
        model was trained using the&nbsp;
        <a
          href="https://www.agriculture-vision.com/agriculture-vision-2022/prize-challenge-2022/agriculture-vision-challenge-2022"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-4 underline hover:text-accent-2"
        >
          Agriculture-Vision dataset
        </a>
        , a comprehensive collection of aerial images that enables precise
        classification of crop conditions. The platform itself is powered by
        React and Next.js, ensuring a seamless and responsive user experience,
        and is hosted on Vercel for unparalleled speed and reliability.
      </p>
      <Link href="/upload" passHref>
        <button className="mt-8 bg-gradient-to-l from-accent-2 to-accent-4 text-white font-bold py-3 px-8 rounded-full hover:scale-105 transition duration-300 ease-in-out">
          Try Agriscan Now
        </button>
      </Link>
      <p className="text-lg text-center max-w-3xl mt-10 text-gray-700">
        Built with:
      </p>

      <div className="flex flex-wrap justify-center items-center gap-6 mt-4">
        <div className="flex flex-col items-center">
          <FaReact className="text-blue-500 w-12 h-12" />
          <p className="text-sm mt-2 text-gray-600">React</p>
        </div>
        <div className="flex flex-col items-center">
          <SiNextdotjs className="text-black w-12 h-12" />
          <p className="text-sm mt-2 text-gray-600">Next.js</p>
        </div>
        <div className="flex flex-col items-center">
          <SiVercel className="text-black w-12 h-12" />
          <p className="text-sm mt-2 text-gray-600">Vercel</p>
        </div>
        <div className="flex flex-col items-center">
          <SiPytorch className="text-orange-500 w-12 h-12" />
          <p className="text-sm mt-2 text-gray-600">PyTorch</p>
        </div>
        <div className="flex flex-col items-center">
          <FaGitAlt className="text-red-500 w-12 h-12" />
          <p className="text-sm mt-2 text-gray-600">Git</p>
        </div>
        <div className="flex flex-col items-center">
          <VscVscode className="text-blue-500 w-12 h-12" />
          <p className="text-sm mt-2 text-gray-600">VS Code</p>
        </div>
      </div>
    </div>
  );
};

export default Featurepage;
