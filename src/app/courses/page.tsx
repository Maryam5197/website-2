"use client";
import React from "react";
import Header from "../../components/Header";
import Image from "next/image";

const Courses: React.FC = () => {
  return (
    <div>
      <Header />
      <main className="p-8 text-center min-h-screen bg-gray-50">
        <h1 className="text-3xl font-bold mb-6">Our Courses</h1>
        <p className="text-gray-700 mb-10">
          Explore a variety of courses designed to boost your knowledge and skills.
        </p>

        {/* Course Pics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="relative w-full h-64 rounded-lg overflow-hidden shadow-lg">
            <Image src="/edu1.jpg" alt="Web Development Course" fill className="object-cover" />
          </div>
          <div className="relative w-full h-64 rounded-lg overflow-hidden shadow-lg">
            <Image src="/edu2.jpg" alt="Design Course" fill className="object-cover" />
          </div>
          <div className="relative w-full h-64 rounded-lg overflow-hidden shadow-lg">
            <Image src="/edu3.jpg" alt="AI & Data Science Course" fill className="object-cover" />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Courses;
