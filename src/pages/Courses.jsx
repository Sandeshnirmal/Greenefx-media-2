import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import {
  faPhoneAlt,
  faEnvelope,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import courses from "../data/courses";
import CourseDetailPage from "../components/CourseDetailPage";

// --- COMPONENTS ---

const HeroSection = () => (
  <section className="bg-[#1ab668] relative overflow-hidden h-screen flex items-center justify-center text-center">
    <div className="absolute inset-0 hidden md:block">
      <div className="absolute text-green-300/70 text-3xl top-[15%] left-[20%]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.084a1 1 0 0 0 0 1.838l8.57 3.908a2 2 0 0 0 1.66 0z" />
          <path d="M22 10v6" />
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
        </svg>
      </div>
      <div className="absolute text-teal-300/70 text-5xl top-[10%] left-[50%] -translate-x-1/2 animate-pulse">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      </div>
      <div className="absolute text-cyan-300/70 text-4xl top-[20%] left-[80%]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="56"
          height="56"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      </div>
      <div className="absolute text-violet-300/70 text-3xl top-[50%] left-[10%]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <line x1="10" y1="9" x2="8" y2="9" />
        </svg>
      </div>
      <div className="absolute text-sky-300/70 text-4xl bottom-[15%] left-[30%]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="56"
          height="56"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      </div>
      <div className="absolute text-amber-300/70 text-2xl bottom-[40%] left-[65%]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z" />
        </svg>
      </div>
      <div className="absolute text-green-300/70 text-3xl bottom-[10%] right-[10%]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      </div>
      <div className="absolute text-amber-300/70 text-4xl top-[70%] left-[15%]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="56"
          height="56"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      </div>
      <div className="absolute text-sky-300/70 text-3xl top-[65%] right-[15%]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
        </svg>
      </div>
      <div className="absolute text-violet-300/70 text-5xl bottom-[25%] right-[35%]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="M12 8v8" />
          <path d="m8.5 14 7-4" />
          <path d="m8.5 10 7 4" />
        </svg>
      </div>
    </div>

    <div className="container mx-auto px-6 relative z-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
          Unlock Your Potential in Tech & Design
        </h1>
        <p className="text-lg text-white font-bold mb-8 max-w-2xl mx-auto">
          Join GreenEFX Media for industry-focused, hands-on training in the
          latest software and technologies. Start your career journey with us
          today.
        </p>
        <button
          onClick={() => {
            document
              .querySelector("main")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="bg-green-500 text-white font-bold py-4 px-8 rounded-lg hover:bg-green-600 transition-transform transform hover:scale-105 shadow-lg shadow-green-500/30 text-lg"
        >
          Explore Courses
        </button>
      </div>
    </div>
  </section>
);


const CourseCard = ({ course, onCourseSelect }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200/80 transform hover:-translate-y-2 transition-all duration-300 flex flex-col">
    <div className="relative">
      <img
        src={course.images[1]}
        alt={course.title}
        className="h-48 w-full object-cover"
      />
      <div className="absolute top-0 right-0 bg-green-500 text-white px-3 py-1 m-2 rounded-md text-sm font-semibold">
        Best Seller
      </div>
    </div>
    <div className="p-6 flex-grow flex flex-col">
      <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 flex-grow">
        {course.title}
      </h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-4">
        {course.shortDescription}
      </p>
    </div>
    <div className="p-6 pt-0">
      <button
        onClick={() => onCourseSelect(course.id)}
        className="w-full bg-green-500 text-white font-semibold py-3 rounded-lg hover:bg-green-600 transition-colors duration-300"
      >
        Learn More
      </button>
    </div>
  </div>
);

const CourseListPage = ({ onCourseSelect }) => (
  <div>
    <HeroSection />
    <main className="py-16 sm:py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Our Courses
          </h2>
          <p className="text-gray-500 mt-2">
            Explore our range of expert-led training programs.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onCourseSelect={onCourseSelect}
            />
          ))}
        </div>
      </div>
    </main>
  </div>
);

// --- MAIN APP ---

export default function App() {
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  const handleCourseSelect = (courseId) => {
    setSelectedCourseId(courseId);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setSelectedCourseId(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      {selectedCourseId ? (
        <CourseDetailPage courseId={selectedCourseId} onBack={handleBack} />
      ) : (
        <CourseListPage onCourseSelect={handleCourseSelect} />
      )}
      <Footer />
    </div>
  );
}