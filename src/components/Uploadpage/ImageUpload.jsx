"use client";
import React, { useState } from "react";

const ImageUpload = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
    }
  };
  return (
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
      {selectedImage && (
        <div className="mt-6 h-[var(--screen-height)]">
          <img
            src={selectedImage}
            alt="Uploaded Preview"
            className="w-64 h-64 object-cover rounded-lg shadow-md bg-accent-2"
          />
          <p className="text-sm text-center text-text-light mt-2">Your uploaded image</p>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;