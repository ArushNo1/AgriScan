"use client";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Line } from "react-chartjs-2";
import { motion } from "framer-motion";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const userName = "John Doe"; // Replace with dynamic user data if needed
  const fieldStats = {
    watered: 85,
    healthy: 72,
  };
  const commonIssues = [
    { issue: "Water Stress", percentage: 40 },
    { issue: "Nutrient Deficiency", percentage: 30 },
    { issue: "Pest Infestation", percentage: 20 },
    { issue: "Weed Growth", percentage: 10 },
  ];
  const suggestions = [
    "Increase irrigation in Zone 3.",
    "Apply nitrogen-based fertilizer to Zone 5.",
    "Inspect Zone 2 for potential pest activity.",
  ];
  const issuesOverTimeData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        label: "Water Stress",
        data: [30, 25, 20, 15],
        borderColor: "rgba(255, 99, 132, 1)",
        backgroundColor: "rgba(255, 99, 132, 0.2)",
      },
      {
        label: "Nutrient Deficiency",
        data: [10, 15, 20, 25],
        borderColor: "rgba(54, 162, 235, 1)",
        backgroundColor: "rgba(54, 162, 235, 0.2)",
      },
    ],
  };

  const imagesUploaded = 2;
  const requiredImages = 5;

  return (
    <div>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-20 py-10">
        {/* Header */}
        <motion.h1
          className="text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Hello, {userName}!
        </motion.h1>
        <motion.p
          className="text-lg text-gray-700 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Welcome back to your Agriscan dashboard.
        </motion.p>

        {/* Your Land Section */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md mb-10 w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4 text-accent-2">Your Land</h2>
          <div className="mb-4">
            <p className="text-gray-600 mb-2">Watered Crops</p>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-accent-4 h-4 rounded-full"
                style={{ width: `${fieldStats.watered}%` }}
              ></div>
            </div>
          </div>
          <div>
            <p className="text-gray-600 mb-2">Healthy Crops</p>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-accent-2 h-4 rounded-full"
                style={{ width: `${fieldStats.healthy}%` }}
              ></div>
            </div>
          </div>
        </motion.div>

        {/* Next Steps Section */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md mb-10 w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4 text-accent-2">Next Steps</h2>
          <ul className="list-disc list-inside text-gray-600">
            {suggestions.map((suggestion, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.2, duration: 0.5 }}
              >
                {suggestion}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Top Issues Section */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md mb-10 w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4 text-accent-2">Top Issues</h2>
          <ul className="text-gray-600">
            {commonIssues.map((issue, index) => (
              <motion.li
                key={index}
                className="flex justify-between items-center mb-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 + index * 0.2, duration: 0.5 }}
              >
                <span>{issue.issue}</span>
                <div className="w-2/3 bg-gray-200 rounded-full h-4">
                  <div
                    className="bg-accent-4 h-4 rounded-full"
                    style={{ width: `${issue.percentage}%` }}
                  ></div>
                </div>
                <span className="ml-2">{issue.percentage}%</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Insights Over Time Graph */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-md mb-10 w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4 text-accent-2">Insights Over Time</h2>
          {imagesUploaded >= requiredImages ? (
            <Line data={issuesOverTimeData} />
          ) : (
            <div className="text-center text-gray-600">
              <p className="mb-4">
                Upload {requiredImages - imagesUploaded} more images to unlock this feature.
              </p>
              <button className="bg-gradient-to-l from-accent-2 to-accent-4 text-white font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
                Upload Images
              </button>
            </div>
          )}
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}