import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
  faArrowRight,
  faPlus,
  faStar,
  faStarHalfAlt,
  faPaperPlane,
  faCogs,
  faPaintBrush,
  faBullhorn,
  faAtom,
  faChartSimple,
  faCode,
  faPhoneAlt,
  faEnvelope,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";
import { faStar as faRegStar } from "@fortawesome/free-regular-svg-icons";
import {
  faLine,
  faFacebookF,
  faSpotify,
  faPlaystation,
  faDribbble,
  faApple,
  faTwitter,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// --- Inline SVG Icons (Reused from App.jsx, but with new purpose/colors) ---

const LayersIcon = (
  props // Represents Visual Identity / Layers
) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const FeatherIcon = (
  props // Represents Fine Detail / Typography
) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5.6 9.31a6 6 0 0 0 8.49 8.49l.01-.01V21l-4.5-4.5" />
    <path d="M9 13l-4 4-2 2h3l3-3" />
  </svg>
);

const RulersIcon = (
  props // Represents Systems / Grid
) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 3l5 5-11 11-5-5L16 3z" />
    <line x1="15" y1="7" x2="19" y2="11" />
    <line x1="11" y1="13" x2="13" y2="11" />
    <line x1="7" y1="15" x2="9" y2="13" />
  </svg>
);

const PlayIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const ChevronRight = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

// Mock data tailored for Graphic Design and Branding
const designData = [
  {
    title: "Comprehensive Brand Identity System",
    description:
      "Created a full visual identity, including logo suite, typography standards, color palettes, and a 50-page brand style guide for a growing tech startup.",
    icon: RulersIcon,
    color: "text-red-700",
  },
  {
    title: "E-Commerce UI/UX Redesign",
    description:
      "Led the design overhaul for a major retail platform, focusing on mobile-first interaction and improving checkout flow, resulting in a 25% conversion lift.",
    icon: LayersIcon,
    color: "text-teal-700",
  },
  {
    title: "Sustainable Packaging Series",
    description:
      "Designed a modular, eco-friendly packaging system for a new line of wellness products, emphasizing premium tactile finishes and minimal material waste.",
    icon: FeatherIcon,
    color: "text-emerald-700",
  },
];

// Graphic Design Portfolio Component
export const GraphicDesign = () => {
  const [isHovered, setIsHovered] = useState(false);

  // Placeholder video embed details (different ID from the Ad page)
  const videoId = "B5-N_1q6d1g";
  const videoTitle = "Introduction to My Graphic Design & Branding Work";

  return (
    // Main container: Light background (gray-50), Dark text (gray-900)
    <>
    <Navbar theme='light'/>
    <div className="min-h-screen mt-30 bg-gray-50 text-gray-900 font-sans p-4 md:p-8">
      
      <main className="max-w-7xl mx-auto space-y-16">
        {/* Section 1: Hero and Video Introduction */}
        <section
          id="intro"
          className="flex flex-col lg:flex-row gap-10 items-center"
        >
          {/* Text Content */}
          <div className="lg:w-1/2 space-y-6">
            <span className="text-xl font-semibold text-red-600 uppercase tracking-widest">
              Graphic Design & Visual Branding
            </span>
            <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Design That Builds{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-emerald-500">
                Trust and Recognition
              </span>
              .
            </h2>
            <p className="text-gray-700 text-lg">
              This brief video showcases my philosophy on modern design—focusing
              on clarity, system-thinking, and creating memorable visual
              identities that stand the test of time and market trends.
            </p>
            <button className="flex items-center space-x-2 px-6 py-3 mt-4 text-white bg-emerald-600 rounded-full font-bold shadow-lg hover:bg-emerald-700 transition duration-300 ease-in-out transform hover:scale-[1.02]">
              <span>Explore Full Design Systems</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Video Embed */}
          <div className="lg:w-1/2 w-full">
            <div
              className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl transition duration-500 hover:shadow-emerald-500/50"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* YouTube iframe wrapper */}
              <iframe
                src={`https://www.youtube.com/embed/${videoId}?rel=0`}
                title={videoTitle}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>

              {/* Overlay for a play button aesthetic */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                  className={`p-4 bg-white/50 backdrop-blur-sm rounded-full transition duration-300 ${
                    isHovered ? "scale-110 opacity-100" : "scale-100 opacity-90"
                  }`}
                >
                  <PlayIcon className="w-8 h-8 text-emerald-600" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 text-sm font-medium bg-white/80 px-3 py-1 rounded-full text-emerald-600 border border-emerald-400">
                Visual Philosophy Video
              </div>
            </div>
          </div>
        </section>

        {/* Horizontal Divider */}
        <div className="py-4 border-t border-gray-200"></div>

        {/* Section 2: Core Expertise */}
        <section className="space-y-10">
          <h3 className="text-4xl font-bold text-center text-gray-900">
            My Design Pillars
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Skill Card 1: Visual Identity */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 hover:bg-emerald-50 transition duration-300 shadow-lg">
              <LayersIcon className="w-8 h-8 text-red-700 mb-4" />
              <h4 className="text-2xl font-semibold mb-2 text-gray-900">
                Visual Identity
              </h4>
              <p className="text-gray-600">
                Crafting scalable brand marks, cohesive color palettes, and
                comprehensive guidelines for consistent brand application across
                all channels.
              </p>
            </div>

            {/* Skill Card 2: Design Systems */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 hover:bg-emerald-50 transition duration-300 shadow-lg">
              <RulersIcon className="w-8 h-8 text-teal-700 mb-4" />
              <h4 className="text-2xl font-semibold mb-2 text-gray-900">
                System Thinking
              </h4>
              <p className="text-gray-600">
                Applying modular design principles to build efficient UI/UX
                frameworks, reducing technical debt and speeding up content
                deployment.
              </p>
            </div>

            {/* Skill Card 3: Print & Digital */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 hover:bg-emerald-50 transition duration-300 shadow-lg">
              <FeatherIcon className="w-8 h-8 text-emerald-700 mb-4" />
              <h4 className="text-2xl font-semibold mb-2 text-gray-900">
                Collateral & Detail
              </h4>
              <p className="text-gray-600">
                Expertise in high-fidelity digital assets, print production,
                packaging design, and creating pixel-perfect final deliverables.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Featured Campaigns */}
        <section id="work" className="space-y-10">
          <h3 className="text-4xl font-bold text-center text-gray-900">
            Featured Design Projects
          </h3>

          <div className="grid grid-cols-1 gap-8">
            {designData.map((project, index) => (
              <div
                key={index}
                className="p-6 md:p-8 bg-white rounded-xl border border-gray-200 flex flex-col md:flex-row items-start md:items-center gap-6 shadow-lg hover:shadow-xl hover:border-emerald-600 transition duration-300"
              >
                <div
                  className={`p-4 rounded-lg flex-shrink-0 ${project.color.replace(
                    "text-",
                    "bg-"
                  )}/10`}
                >
                  <project.icon className={`w-8 h-8 ${project.color}`} />
                </div>
                <div className="flex-grow">
                  <h4 className="text-2xl font-bold text-gray-900 mb-1">
                    {project.title}
                  </h4>
                  <p className="text-gray-600">{project.description}</p>
                </div>
                <a
                  href="#details"
                  className="flex items-center text-sm font-medium text-emerald-600 hover:text-emerald-500 flex-shrink-0 transition"
                >
                  View Design Case
                  <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            ))}
          </div>
        </section>

        
      </main>
    </div>
    <Footer/>
    </>
  );
};

export default GraphicDesign;