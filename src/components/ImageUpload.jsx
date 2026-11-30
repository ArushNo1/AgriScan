"use client";
import { uploadImageToBackend } from "@/utils/uploadImage";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { motion } from "framer-motion";

const demoImages = [
  { src: "/demo1.jpg", alt: "Demo Image 1" },
  { src: "/demo2.jpg", alt: "Demo Image 2" },
  { src: "/demo3.jpg", alt: "Demo Image 3" },
];

const ImageUpload = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageSource, setImageSource] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
      setImageSource("uploaded");
      setIsLoading(true);

      try {
        const response = await uploadImageToBackend(file);
        console.log("Analysis result:", response);

        // Redirect to the results page with the analysis result
        router.push(
          `/results?top_issue=${encodeURIComponent(response.top_issue)}&probabilities=${encodeURIComponent(
            JSON.stringify(response.probabilities)
          )}`
        );
      } catch (error) {
        console.error("Error uploading file:", error);
      } finally {
        setIsLoading(false);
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
    <motion.div
      className="flex flex-col items-center mb-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Header */}
      <motion.h1
        className="text-4xl font-bold mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Upload or Choose a Demo Image
      </motion.h1>
      <motion.p
        className="text-lg text-center mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Upload your own image for analysis or select one of our demo images to
        see how Agriscan works.
      </motion.p>

      {/* Upload Image Section */}
      <motion.div
        className="flex flex-col items-center mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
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
      </motion.div>

      {/* Loading Spinner */}
      {isLoading && (
        <motion.div
          className="flex items-center justify-center mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-12 h-12 border-4 border-accent-2 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-center text-text-light mt-2 ml-4">
            Uploading image...
          </p>
        </motion.div>
      )}

      {/* Selected Image Preview */}
      {!isLoading && selectedImage && (
        <motion.div
          className="mt-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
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
        </motion.div>
      )}

      {/* Demo Images Section */}
      <motion.div
        className="flex flex-col items-center mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <h2 className="text-2xl font-bold my-4">Choose a Demo Image</h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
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
          {demoImages.map((image, index) => (
            <motion.div
              key={index}
              className="cursor-pointer"
              onClick={() => handleDemoSelect(image.src)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-64 h-64 object-cover rounded-lg shadow-md transition duration-300 ease-in-out"
              />
              <p className="text-sm text-center text-text-light mt-2">
                {image.alt}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default ImageUpload;
