"use client";
import React, { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubscribed(true); // Show the confirmation message
  };

  return (
    <div className="bg-bg-1 py-36 px-6 md:px-20 flex flex-col items-center text-center rounded-lg shadow-lg">
      {!subscribed ? (
        <>
          <h2 className="text-3xl font-bold text-text-dark mb-4">
            Stay Updated with Agriscan
          </h2>
          <p className="text-lg text-text-light mb-8">
            Subscribe to our newsletter to receive the latest updates, tips, and
            insights about modern farming and AI technology.
          </p>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col md:flex-row items-center w-full max-w-2xl gap-4"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 py-3 px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-4"
            />
            <button
              type="submit"
              className="bg-gradient-to-l from-accent-4 to-accent-2 text-white font-bold py-3 px-6 rounded-lg hover:scale-105 transition duration-300 ease-in-out"
            >
              Subscribe
            </button>
          </form>
        </>
      ) : (
        <ConfirmationMessage email={email} />
      )}
    </div>
  );
};

const ConfirmationMessage = ({ email }) => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-text-dark mb-4">
        Thank You for Subscribing!
      </h2>
      <p className="text-lg text-text-light">
        You have successfully subscribed with the email: <strong>{email}</strong>
      </p>
    </div>
  );
};

export default Newsletter;