"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const MissionContent = () => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen md:min-h-[60vh] bg-gray-100 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h1
        className="text-4xl font-bold mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Our Mission
      </motion.h1>
      <motion.p
        className="text-lg text-center max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        At Agriscan, our mission is to revolutionize the agricultural industry
        by providing innovative solutions that empower farmers and agronomists
        to make data-driven decisions. We aim to enhance crop yield, optimize
        resource usage, and promote sustainable farming practices through
        advanced technology and analytics.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <Link href="/upload" passHref>
          <button className="mt-4 bg-gradient-to-l from-accent-2 to-accent-4 text-white font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
            Join Us
          </button>
        </Link>
      </motion.div>
    </motion.div>
  );
};

const Privacy = () => {
  return (
    <motion.div
      className="bg-bg-4 py-20 px-6 md:px-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h1
        className="text-4xl font-bold text-center mb-10 text-accent-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Privacy Policy
      </motion.h1>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
      >
        {/* Card 1 */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <div className="w-16 h-16 bg-accent-2 text-white flex items-center justify-center rounded-full mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 11c0-1.657-1.343-3-3-3s-3 1.343-3 3 1.343 3 3 3 3-1.343 3-3z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 11c0-1.657-1.343-3-3-3s-3 1.343-3 3 1.343 3 3 3 3-1.343 3-3z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-accent-2 mb-2">
            Data Security
          </h2>
          <p className="text-text-light">
            Your uploaded images are securely stored and processed using
            advanced encryption technologies. We ensure your data is safe and
            private.
          </p>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <div className="w-16 h-16 bg-accent-4 text-white flex items-center justify-center rounded-full mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-accent-4 mb-2">
            User Control
          </h2>
          <p className="text-text-light">
            Only you have access to your data. No one else can view or use your
            images without your explicit permission.
          </p>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <div className="w-16 h-16 bg-accent-3 text-white flex items-center justify-center rounded-full mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-accent-3 mb-2">
            Transparency
          </h2>
          <p className="text-text-light">
            We are committed to maintaining transparency in how we handle your
            data. Contact us for any questions about our privacy practices.
          </p>
        </motion.div>

        {/* Card 4 */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <div className="w-16 h-16 bg-accent-1 text-white flex items-center justify-center rounded-full mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-accent-1 mb-2">
            Commitment
          </h2>
          <p className="text-text-light">
            Our platform is designed to empower you with actionable insights
            while keeping your data safe and private.
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const teamMembers = [
  {
    name: "Arush Bodla",
    role: "Website Engineer",
    description:
      "Arush develops the platform's core features, ensuring a seamless user experience.",
  },
  {
    name: "Rhea Nirmal",
    role: "Design Engineer",
    description:
      "Rhea creates the user interface and experience, making sure it's intuitive and user-friendly.",
  },
  {
    name: "Rohit Rajakumar",
    role: "AI Engineer",
    description:
      "Rohit develops the AI algorithms that power our image analysis and insights.",
  },
  {
    name: "Brian Tay",
    role: "Backend Engineer",
    description:
      "Brian manages the server-side logic and database, ensuring smooth data flow.",
  },
];

const Team = () => {
  return (
    <motion.div
      className="bg-bg-1 py-20 px-10 md:px-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h1
        className="text-4xl font-bold text-center mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Meet the Team
      </motion.h1>
      <motion.p
        className="text-lg text-center text-text-light max-w-3xl mx-auto mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Our team is dedicated to empowering farmers with innovative AI
        solutions. Meet the people behind Agriscan.
      </motion.p>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
      >
        {teamMembers.map((member, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-md"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <h3 className="text-xl font-bold">{member.name}</h3>
            <p className="text-sm text-accent-2 font-semibold">{member.role}</p>
            <p className="text-sm text-text-light mt-2">{member.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

const MissionPage = () => {
  return (
    <div>
      <MissionContent />
      <Privacy />
      <Team />
    </div>
  );
};

export default MissionPage;