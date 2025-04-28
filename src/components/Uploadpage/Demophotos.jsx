"use client";
import React from "react";

const demoImages = [
  { src: "/demo1.jpg", alt: "Demo Image 1" },
  { src: "/demo2.jpg", alt: "Demo Image 2" },
  { src: "/demo3.jpg", alt: "Demo Image 3" },
];

const Demophotos = () => {
  const handleDemoSelect = (src) => {
    console.log(`Selected demo image: ${src}`);
    // Add logic to analyze the selected demo image
  };

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-4">Choose a Demo Image</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {demoImages.map((image, index) => (
          <div
            key={index}
            className="cursor-pointer"
            onClick={() => handleDemoSelect(image.src)}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-64 h-64 object-cover rounded-lg shadow-md hover:scale-105 transition duration-300 ease-in-out"
            />
            <p className="text-sm text-center text-text-light mt-2">
              {image.alt}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Demophotos;