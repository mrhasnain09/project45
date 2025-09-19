"use client";

import React from "react";
import Link from "next/link";

const HomeMapsPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-gradient-to-tr from-green-50 via-blue-100 to-blue-200 text-gray-900 flex flex-col">
      
      {/* Header */}
      <header className="w-full bg-blue-800 text-white shadow-lg py-5 px-10 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold tracking-wider">🏠 HomeMaps</h1>
        <nav className="flex space-x-10 text-lg font-medium">
          <Link href="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link href="/contact" className="hover:text-yellow-300 transition">Contact</Link>
        </nav>
      </header>

      {/* Main Section Zig Zag */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20 gap-10 flex-1">
        
        {/* Left Side */}
        <div className="flex-1 text-left space-y-6">
          <h2 className="text-5xl font-extrabold text-blue-900 leading-snug">
            Welcome to <br /> Home Maps
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Discover homes, neighborhoods, and local communities with our interactive maps.  
            Navigate through areas and plan your dream living space with ease.
          </p>
        </div>

        {/* Right Side */}
        <div className="flex-1 flex flex-col items-center md:items-end">
          <Link 
            href="/contact" 
            className="px-10 py-4 bg-green-600 text-white text-lg rounded-xl shadow-lg hover:bg-green-700 transition"
          >
            Explore Maps
          </Link>
        </div>
      </section>

      {/* Bottom Section */}
      <footer className="bg-white shadow-inner py-10 text-center">
        <p className="text-gray-700 text-lg">
          🌍 "Your journey to the perfect home begins with the right map."
        </p>
      </footer>
    </main>
  );
};

export default HomeMapsPage;
