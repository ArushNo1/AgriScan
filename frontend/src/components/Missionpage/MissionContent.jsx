import React from "react";
import Link from "next/link";

const MissionContent = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen md:min-h-[60vh] bg-gray-100 px-6">
      <h1 className="text-4xl font-bold mb-4">Our Mission</h1>
      <p className="text-lg text-center max-w-2xl">
        At Agriscan, our mission is to revolutionize the agricultural industry
        by providing innovative solutions that empower farmers and agronomists
        to make data-driven decisions. We aim to enhance crop yield, optimize
        resource usage, and promote sustainable farming practices through
        advanced technology and analytics.
      </p>
      <Link href="/upload" passHref>
        <button className="mt-4 bg-gradient-to-l from-accent-2 to-accent-4 text-white font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
          Join Us
        </button>
      </Link>
    </div>
  );
};

export default MissionContent;
