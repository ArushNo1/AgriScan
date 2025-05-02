"use client";
import { useSearchParams, useRouter } from "next/navigation";
import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
} from "chart.js";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip);

const ResultsPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const topIssue = searchParams.get("top_issue");
  const probabilities = JSON.parse(searchParams.get("probabilities") || "{}");

  // Prepare data for the bar chart
  const chartData = {
    labels: Object.keys(probabilities),
    datasets: [
      {
        data: Object.values(probabilities),
        backgroundColor: "rgba(75, 192, 192, 0.5)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  };

  // Chart options without the legend
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false, // Remove the legend
      },
      title: {
        display: true,
        text: "Crop Analysis Metrics",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 1, // Ensure probabilities stay within 0-1
      },
    },
  };

  return (
    <div>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-screen bg-bg-2 px-6 py-10">
        <h1 className="text-4xl font-bold mb-6">Crop Analysis Results</h1>
        <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-2xl">
          <h2 className="text-2xl font-bold mb-4">Top Issue Detected</h2>
          <p className="text-lg text-accent-2 mb-6">
            {topIssue || "No issues detected"}
          </p>

          <h2 className="text-2xl font-bold mb-4">Numerical Insights</h2>
          <div className="mb-6">
            <Bar data={chartData} options={chartOptions} />
          </div>

          <button
            onClick={() => router.push("/upload")}
            className="mt-6 bg-gradient-to-l from-accent-2 to-accent-4 text-white font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out"
          >
            Try Another
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ResultsPage;