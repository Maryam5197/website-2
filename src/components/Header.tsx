"use client";
import React from "react";
import Link from "next/link";

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-blue-800 text-white shadow-md">
      <h1 className="text-2xl font-bold">EduLearn</h1>
      <nav className="flex space-x-6">
        <Link href="/">Home</Link>
        <Link href="/courses">Courses</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </header>
  );
};

export default Header;
