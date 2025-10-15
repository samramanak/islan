"use client";
import React from "react";
import Image from "next/image";

export default function ParadiseIsland() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-200 via-pink-200 to-yellow-100 text-gray-800 overflow-x-hidden">
      {/* Shining animated background */}
      <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-100 via-pink-100 to-yellow-50 opacity-50"></div>

      {/* Navbar */}
      <header className="relative z-10 flex justify-between items-center p-6 bg-white/40 backdrop-blur-md shadow-lg">
        <h1 className="text-3xl font-bold text-pink-600 animate-pulse">Paradise Island</h1>
        <nav className="space-x-6">
          <a href="#home" className="hover:text-pink-500 font-semibold">Home</a>
          <a href="#about" className="hover:text-blue-500 font-semibold">About</a>
          <a href="#contact" className="hover:text-yellow-500 font-semibold">Contact</a>
        </nav>
      </header>

      {/* Home Section */}
      <section id="home" className="relative z-10 text-center py-20">
        <h2 className="text-5xl font-extrabold text-pink-600 drop-shadow-md">Welcome to Paradise</h2>
        <p className="mt-4 text-lg text-gray-700">
          Feel the calm breeze and beauty of endless shores.
        </p>
        <div className="mt-8 flex justify-center gap-6 flex-wrap">
          <Image src="/isl1.jpg" alt="Beach" width={300} height={200} className="rounded-2xl shadow-lg" />
          <Image src="/isl2.jpg" alt="Sunset" width={300} height={200} className="rounded-2xl shadow-lg" />
          <Image src="/isl3.jpg" alt="Palm Trees" width={300} height={200} className="rounded-2xl shadow-lg" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 py-20 text-center bg-white/50 backdrop-blur-md mt-10 shadow-inner">
        <h2 className="text-4xl font-bold text-blue-600 mb-4">About Paradise</h2>
        <p className="max-w-3xl mx-auto text-gray-700 text-lg">
          Paradise Island is a dream destination filled with crystal-clear waters, golden sands, 
          and beautiful sunsets. It’s the perfect escape for peace and joy. 
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 py-20 text-center">
        <h2 className="text-4xl font-bold text-yellow-600 mb-4">Contact Us</h2>
        <p className="text-gray-700 text-lg">For bookings or more information, reach out to us at:</p>
        <p className="mt-2 text-pink-600 font-semibold">Samra Manak</p>
        <p className="text-gray-800">📞 </p>
      </section>

      <footer className="text-center py-6 bg-white/40 backdrop-blur-md text-sm text-gray-600">
        © 2025 Paradise Island | Designed by Samra Manak
      </footer>
    </main>
  );
}
