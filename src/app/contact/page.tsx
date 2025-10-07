import React from "react";

const Contact = () => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-blue-700">Contact Us</h2>
      <p className="mt-4 text-gray-700">We’d love to hear from you!</p>
      <form className="mt-6 space-y-4 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded-lg p-2"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border rounded-lg p-2"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border rounded-lg p-2"
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default Contact;
