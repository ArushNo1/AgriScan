import Link from "next/link";
import Image from "next/image";
import React from "react";

const Section2 = () => {
  return (
    <div className="bg-bg-1 flex flex-col items-center w-screen h-[var(--screen-height)]">
      <div className="flex flex-row items-center justify-center py-20 px-20 gap-20 h-full">
        <div className="bg-ui-3 py-4 flex-1 flex flex-col h-full items-center justify-center rounded-2xl">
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
        </div>
        <div className="relative flex-1 h-full rounded-2xl overflow-hidden flex flex-col border-4 border-ui-2">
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
        </div>
      </div>
    </div>
  );
};

export default Section2;