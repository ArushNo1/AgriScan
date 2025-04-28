import Navbar from "@/components/Navbar";
import Demophotos from "@/components/Uploadpage/Demophotos";
import ImageUpload from "@/components/Uploadpage/ImageUpload";
import React from "react";

export default function UploadPage() {
  return (
    <div>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-screen bg-bg-2 px-6 py-10">
        <h1 className="text-4xl font-bold mb-6">
          Upload or Choose a Demo Image
        </h1>
        <p className="text-lg text-center mb-10">
          Upload your own image for analysis or select one of our demo images to
          see how Agriscan works.
        </p>
        <ImageUpload />
        <Demophotos />
      </div>
    </div>
  );
}
