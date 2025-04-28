import Image from "next/image";
import Link from "next/link";
import React from "react";

const Section2 = () => {
  return (
    <div className="bg-bg-2 flex flex-col items-center w-screen h-[calc(var(--screen-height) / 2)]">
      <div className="flex flex-row items-center justify-center py-20 px-20 gap-20 h-full">
        <h1 className="text-4xl font-bold text-left">
          Start Analyzing Your Land Today
        </h1>
        <div className="py-4 flex-1 flex flex-col h-full items-center justify-center rounded-2xl">
          <div className="flex flex-row items-start w-full px-20">
            <Link href="/upload" passHref>
              <button className="bg-gradient-to-l from-accent-4 to-accent-2 text-white font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
                Try it out
              </button>
            </Link>
            <Link href="/features" passHref>
              <button className="ml-4 bg-white text-text-dark font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
                Learn how it works
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section2;
