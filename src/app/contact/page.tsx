"use client";

import React from "react";

const ContactPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-gradient-to-bl from-blue-100 via-green-50 to-blue-200 text-gray-900 flex flex-col">
      
      {/* Header */}
      <header className="w-full bg-blue-800 text-white shadow-md py-5 px-10 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold">🏠 HomeMaps</h1>
        <nav className="flex space-x-8 text-lg font-medium">
          <a href="/" className="hover:text-yellow-300 transition">Home</a>
          <a href="/contact" className="hover:text-yellow-300 transition">Contact</a>
        </nav>
      </header>

      {/* Contact Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20 gap-12 flex-1">
        
        {/* Left Side */}
        <div className="flex-1 text-left space-y-6">
          <h2 className="text-4xl font-extrabold text-blue-900">Contact Us</h2>
          <p className="text-gray-700 text-lg">
            Have questions about our maps or want to collaborate?  
            Get in touch with us through the form or details below.
          </p>
          <ul className="space-y-3 text-gray-800">
            <li>📍 Address: Home Maps HQ, Main City Road</li>
            <li>📧 Email: support@homemaps.com</li>
            <li>📞 Phone: +92 300 1234567</li>
          </ul>
        </div>

        {/* Right Side (Form) */}
        <div className="flex-1 bg-white shadow-lg rounded-2xl p-8">
          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">Your Name</label>
              <input 
                type="text" 
                placeholder="Enter your name" 
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea 
                placeholder="Write your message..." 
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none h-28"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white shadow-inner py-6 text-center">
        <p className="text-gray-700">🌍 HomeMaps © 2025 — All Rights Reserved.</p>
      </footer>
    </main>
  );
};

export default ContactPage;
