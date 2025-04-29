import Navbar from "@/components/Navbar";
import ImageUpload from "@/components/Uploadpage/ImageUpload";
import React from "react";

export default function UploadPage() {
  return (
    <div>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-screen bg-bg-2 px-6 py-10">
        <ImageUpload />
      </div>
    </div>
  );
}
