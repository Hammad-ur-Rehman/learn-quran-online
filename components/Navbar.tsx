"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-36">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
               <Image src="/quranacademy.jpg" alt="Quran Academy" width={1024} height={1024} className="h-32 w-auto rounded-md" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-brand-gold px-3 py-2 text-sm font-medium transition duration-300"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="text-gray-700 hover:text-brand-gold px-3 py-2 text-sm font-medium transition duration-300"
            >
              About Us
            </Link>
            <Link
              href="/courses"
              className="text-gray-700 hover:text-brand-gold px-3 py-2 text-sm font-medium transition duration-300"
            >
              Courses
            </Link>
            <Link
              href="/pricing"
              className="text-gray-700 hover:text-brand-gold px-3 py-2 text-sm font-medium transition duration-300"
            >
              Pricing
            </Link>
            <Link
              href="/contact"
              className="bg-brand-gold hover:bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition duration-300"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-brand-gold focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <Link
              href="/"
              className="block px-3 py-2 text-gray-700 hover:text-brand-gold hover:bg-gray-50 rounded-md text-base font-medium"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/courses"
              className="block px-3 py-2 text-gray-700 hover:text-brand-gold hover:bg-gray-50 rounded-md text-base font-medium"
              onClick={() => setIsOpen(false)}
            >
              Courses
            </Link>
            <Link
              href="/pricing"
              className="block px-3 py-2 text-gray-700 hover:text-brand-gold hover:bg-gray-50 rounded-md text-base font-medium"
              onClick={() => setIsOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2 text-gray-700 hover:text-brand-gold hover:bg-gray-50 rounded-md text-base font-medium"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="block px-3 py-2 bg-brand-gold text-white rounded-md text-base font-medium"
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

