"use client";
import { uploadImageToBackend } from "@/utils/uploadImage";
import React, { useState } from "react";

const demoImages = [
  { src: "/demo1.jpg", alt: "Demo Image 1" },
  { src: "/demo2.jpg", alt: "Demo Image 2" },
  { src: "/demo3.jpg", alt: "Demo Image 3" },
];

const ImageUpload = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageSource, setImageSource] = useState(null); 

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
      setImageSource("uploaded");

      try {
        const response = await uploadImageToBackend(file);
        console.log("File uploaded:", response);
      } catch (error) {
        console.error("Error uploading file:", error);
      }
    }
  };

  const handleDemoSelect = async (imageUrl) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
  
      const file = new File([blob], "demo.jpg", { type: blob.type });
  
      handleImageUpload({
        target: {
          files: [file],
        },
      });
    } catch (error) {
      console.error("Error selecting demo image:", error);
    }
  };

  return (
    <div className="flex flex-col items-center mb-10">
      <h1 className="text-4xl font-bold mb-6">Upload or Choose a Demo Image</h1>
      <p className="text-lg text-center mb-10">
        Upload your own image for analysis or select one of our demo images to
        see how Agriscan works.
      </p>

      {/* Upload Image Section */}
      <div className="flex flex-col items-center mb-10">
        <label
          htmlFor="image-upload"
          className="cursor-pointer bg-gradient-to-l from-accent-2 to-accent-4 text-white font-bold py-2 px-6 rounded-full hover:scale-105 transition duration-300 ease-in-out"
        >
          Upload Image
        </label>
        <input
          id="image-upload"
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>

      {/* Selected Image Preview */}
      {selectedImage && (
        <div className="mt-6">
          <img
            src={selectedImage}
            alt="Selected Preview"
            className="w-64 h-64 object-cover rounded-lg shadow-md bg-accent-2"
          />
          <p className="text-sm text-center text-text-light mt-2">
            {imageSource === "uploaded"
              ? "Your uploaded image"
              : "Selected demo image"}
          </p>
        </div>
      )}

      {/* Demo Images Section */}
      <div className="flex flex-col items-center mb-10">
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
    </div>
  );
};

export default ImageUpload;