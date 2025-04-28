import React from "react";

const Privacy = () => {
  return (
    <div className="bg-bg-4 flex flex-col items-center justify-center h-[var(--screen-height)] px-6 py-20">
      <h1 className="text-4xl font-bold text-center mb-6">Privacy Policy</h1>
      <p className="text-lg text-center max-w-3xl text-text-light">
        At Agriscan, we take your privacy seriously. Your uploaded images are
        securely stored and processed using advanced encryption technologies.
        Rest assured, no one else can view or access your images without your
        explicit permission. We are committed to maintaining the highest
        standards of data security and privacy.
      </p>
      <p className="text-lg text-center max-w-3xl text-text-light mt-4">
        Our platform is designed to empower you with actionable insights while
        keeping your data safe and private. If you have any questions about our
        privacy practices, feel free to contact us.
      </p>
    </div>
  );
};

export default Privacy; 