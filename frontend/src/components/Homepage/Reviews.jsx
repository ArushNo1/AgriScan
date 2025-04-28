"use client";
import React, { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

const reviews = [
  {
    name: "John Doe",
    location: "Iowa, USA",
    review:
      "Agriscan has completely transformed the way I manage my farm. The insights are accurate and actionable!",
    rating: 5,
  },
  {
    name: "Jane Smith",
    location: "Ontario, Canada",
    review:
      "I love how easy it is to upload images and get instant feedback. Agriscan is a game-changer!",
    rating: 4,
  },
  {
    name: "Carlos Rivera",
    location: "Seville, Spain",
    review:
      "Thanks to Agriscan, I’ve been able to optimize my crop yield and reduce costs significantly.",
    rating: 5,
  },
  {
    name: "Emily Zhang",
    location: "Beijing, China",
    review:
      "The AI-powered insights are incredibly helpful. Agriscan has made farming so much more efficient for me.",
    rating: 4,
  },
];

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? reviews.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
  };

  const currentReview = reviews[currentIndex];

  return (
    <div className="h-[var(--screen-height)] bg-bg-1 flex flex-col items-center py-20 px-10 md:px-20">
      <div className="flex flex-col items-center justify-center px-4 md:px-72">
        <h1 className="text-4xl font-bold text-center">
          What Farmers Are Saying About Agriscan
        </h1>
        <p className="text-lg text-center mt-4">
          Hear from farmers around the world who trust Agriscan to revolutionize
          their agricultural practices.
        </p>
      </div>

      <div className="relative flex flex-col items-center justify-center mt-10 w-full max-w-3xl bg-gray-100 p-8 rounded-lg shadow-lg">
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:scale-105 transition duration-300"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </button>

        {/* Review Content */}
        <p className="text-lg italic text-center">"{currentReview.review}"</p>
        <div className="flex flex-row items-center justify-center mt-4">
          {Array.from({ length: currentReview.rating }).map((_, index) => (
            <Star key={index} className="w-6 h-6 text-yellow-500" />
          ))}
        </div>
        <p className="text-sm text-center mt-4 font-bold">
          - {currentReview.name}, {currentReview.location}
        </p>

        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:scale-105 transition duration-300"
        >
          <ChevronRight className="w-6 h-6 text-gray-600" />
        </button>
      </div>

      {/* Navigation Dots */}
      <div className="flex flex-row items-center justify-center mt-6 gap-2">
        {reviews.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full ${
              index === currentIndex ? "bg-accent-4" : "bg-gray-300"
            }`}
          ></div>
        ))}
      </div>

      {/* Call-to-Action Buttons */}
      <div className="flex flex-row items-center justify-center w-full py-10">
        <Link href="/upload" passHref>
          <button className="bg-gradient-to-l from-accent-2 to-accent-4 text-white font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out">
            Try Agriscan Now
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

export default Reviews;
