import React from "react";

const Home = () => {
  return (
    <div className="text-center">
      <img
        src="image.jpg"
        alt="Travel Destination"
        className="mx-auto rounded-2xl shadow-lg w-full max-w-4xl h-80 object-cover"
      />
      <h2 className="text-3xl font-bold mt-6 text-blue-700">
        Explore The World With Us 🌍
      </h2>
      <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
        Discover breathtaking destinations, plan your dream trips, and enjoy
        unforgettable travel experiences with Travel Explorer.
      </p>
    </div>
  );
};

export default Home;
