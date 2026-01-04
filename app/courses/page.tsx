"use client";

import Link from "next/link";

// TODO: Replace this with your actual Google Form URL
// See GOOGLE_FORM_SETUP.md for detailed instructions
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform";
// Optional: If you want to pre-fill the course name, add your entry ID here (e.g., "entry.123456789")
const COURSE_FIELD_ENTRY_ID = ""; // Leave empty if you don't want to pre-fill

export default function Courses() {
  const handleEnroll = (courseTitle: string) => {
    let formUrl = GOOGLE_FORM_URL;
    
    // If entry ID is provided, pre-fill the course name
    if (COURSE_FIELD_ENTRY_ID) {
      formUrl = `${GOOGLE_FORM_URL}?${COURSE_FIELD_ENTRY_ID}=${encodeURIComponent(courseTitle)}`;
    }
    
    window.open(formUrl, "_blank", "noopener,noreferrer");
  };
  const courses = [
    {
      id: 1,
      title: "Quran Reading Basics",
      description: "Learn the fundamentals of reading the Quran with proper pronunciation and Arabic letters.",
      duration: "3 months",
      level: "Beginner",
      price: "$49/month",
    },
    {
      id: 2,
      title: "Tajweed Course",
      description: "Master the rules of Tajweed to recite the Quran beautifully and correctly.",
      duration: "6 months",
      level: "Intermediate",
      price: "$69/month",
    },
    {
      id: 3,
      title: "Quran Memorization (Hifz)",
      description: "Complete memorization of the Holy Quran with expert guidance and support.",
      duration: "2-3 years",
      level: "Advanced",
      price: "$99/month",
    },
    {
      id: 4,
      title: "Tafseer Course",
      description: "Deep dive into the meanings and interpretations of the Quranic verses.",
      duration: "1 year",
      level: "Intermediate",
      price: "$79/month",
    },
    {
      id: 5,
      title: "Arabic Language for Quran",
      description: "Learn Arabic language to better understand the Quran and its meanings.",
      duration: "1 year",
      level: "Beginner",
      price: "$59/month",
    },
    {
      id: 6,
      title: "Quran Recitation (Qirat)",
      description: "Learn different styles of Quranic recitation from various Qaris.",
      duration: "6 months",
      level: "Intermediate",
      price: "$69/month",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Our Courses
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our comprehensive range of Quranic courses designed for all levels
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
            >
              <div className="p-6">
                <div className="mb-4">
                  <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {course.level}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>⏱️ {course.duration}</span>
                  <span className="text-brand-gold font-bold text-lg">
                    {course.price}
                  </span>
                </div>
                <button
                  onClick={() => handleEnroll(course.title)}
                  className="block w-full text-center bg-brand-gold hover:bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold transition duration-300"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Not sure which course is right for you?
          </p>
          <Link
            href="/contact"
            className="inline-block bg-brand-gold hover:bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold transition duration-300"
          >
            Contact Us for Guidance
          </Link>
        </div>
      </div>
    </div>
  );
}

