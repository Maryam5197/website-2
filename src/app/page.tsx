"use client";
import React from "react";
import Header from "../components/Header";
import Image from "next/image";

const Home: React.FC = () => {
  return (
    <div>
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-700 to-blue-500 text-white flex flex-col items-center justify-center min-h-screen text-center px-6">
        <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
          Welcome to <span className="text-yellow-300">EduLearn</span>
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-6">
          Unlock your potential with world-class online education. Learn from
          experts, anytime, anywhere.
        </p>
        <button className="px-6 py-3 bg-yellow-400 text-blue-900 font-semibold rounded-lg shadow-md hover:bg-yellow-500 transition">
          Get Started
        </button>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-10 text-gray-800">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">Expert Instructors</h3>
            <p className="text-gray-600">
              Learn from industry leaders and professionals with real-world
              experience.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">Flexible Learning</h3>
            <p className="text-gray-600">
              Study at your own pace with lifetime access to all courses.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">Career Growth</h3>
            <p className="text-gray-600">
              Upgrade your skills to boost your career and stand out in the
              market.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-white text-center">
        <h2 className="text-3xl font-bold mb-10 text-gray-800">Our Learning Community</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          <div className="relative w-full h-64 rounded-lg overflow-hidden shadow-lg">
            <Image src="/edu1.jpg" alt="Education 1" fill className="object-cover hover:scale-105 transition" />
          </div>
          <div className="relative w-full h-64 rounded-lg overflow-hidden shadow-lg">
            <Image src="/edu2.jpg" alt="Education 2" fill className="object-cover hover:scale-105 transition" />
          </div>
          <div className="relative w-full h-64 rounded-lg overflow-hidden shadow-lg">
            <Image src="/edu3.jpg" alt="Education 3" fill className="object-cover hover:scale-105 transition" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
