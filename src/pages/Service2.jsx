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


// --- Inline SVG Icons (Replacing lucide-react for single-file mandate) ---

const ZapIcon = (props) => (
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
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const TargetIcon = (props) => (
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
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const MonitorIcon = (props) => (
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
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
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

// Mock data for the portfolio showcase
const campaignData = [
  {
    title: "The Future is Now: Product Launch",
    description:
      "A fully integrated cross-channel campaign (digital, OOH, social) resulting in a 45% increase in pre-orders and exceeding Q1 sales targets by 20%.",
    icon: TargetIcon,
    color: "text-red-700", // Darker red for light background
  },
  {
    title: "Micro-Moment Social Strategy",
    description:
      "Developed and executed a reactive social content strategy, achieving 15M organic impressions and a 12x increase in engagement rate within three months.",
    icon: ZapIcon,
    color: "text-teal-700", // Teal/Green accent
  },
  {
    title: "Brand Voice & Visual Identity Refresh",
    description:
      "Led the creative refresh for a major B2B client, improving brand recognition metrics by 30% and modernizing their market presence.",
    icon: MonitorIcon,
    color: "text-emerald-700", // Emerald/Green accent
  },
];

//Navbar Component
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [navState, setNavState] = useState({ visible: true, top: true });

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const visible = lastScrollY > currentScrollY || currentScrollY < 10;
      const top = currentScrollY < 50;

      setNavState({ visible, top });
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navClasses = `fixed top-0 left-0 right-0 z-50 duration-300 ${ 
    navState.visible ? "translate-y-0" : "-translate-y-full" 
  } ${ 
    navState.top ? "bg-transparent text-white" : "bg-white text-black shadow-md" 
  }`;
  const textClasses = navState.top ? "text-black" : "text-black";
  const buttonClasses = navState.top
    ? "border-green-500 text-green-500 hover:bg-green-500 hover:text-white"
    : "border-green-500 text-green-500 hover:bg-green-500 hover:text-white";
  const mobileMenuButtonClasses = navState.top ? "text-white" : "text-black";

  return (
    <nav className={navClasses}>
      <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="ml-[5%] mr-[7%] flex justify-evenly items-center ">
          <div className="flex-shrink-0 ">
            <img
              src="src/assets/Gefx_logo.webp"
              alt="Greens Logo"
              className="h-[5vw] md:h-[4rem] w-auto transition-all duration-300"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://placehold.co/150x50/transparent/333333?text=Logo";
              }}
            />
          </div>
          <ul
            className={`hidden md:flex items-center text-[1.3vw] lg:space-x-10 font-semibold ${textClasses}`}
          >
            <li>
              <a href="/" className="hover:opacity-75 transition-opacity">
                About
              </a>
            </li>
           
            <li>
              <Link to="/services" className="hover:opacity-75">
                Service
              </Link>
            </li>
            <li>
              <Link
                to="/Courses"
                className="hover:opacity-75 transition-opacity"
              >
                Training
              </Link>
            </li>
            <li>
              <a href="#career" className="hover:opacity-75 transition-opacity">
                Career
              </a>
            </li>
            <li>
              <a href="#" className="hover:opacity-75 transition-opacity">
                Blog
              </a>
            </li>
          </ul>
          <a
            href="#"
            className={`hidden md:block bg-transparent border-2 rounded-lg text-base px-6 lg:px-8 py-2 lg:py-3 font-semibold transition-all duration-300  ${buttonClasses}`}
          >
            Enquire Now
          </a>
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`${mobileMenuButtonClasses} focus:outline-none`}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={
                    isMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16m-7 6h7"
                  }
                ></path>
              </svg>
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div
            className={`md:hidden mt-4 rounded-md ${
              navState.top ? "bg-black/20 backdrop-blur-sm" : "bg-white"
            }`}
          >
            <ul
              className={`flex flex-col items-center space-y-4 font-semibold py-4 ${textClasses}`}
            >
              <li>
                <a href="#" className="hover:opacity-75">
                  About
                </a>
              </li>
              <li>
                <a href="Course.jsx" className="hover:opacity-75">
                  Training
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-75">
                  Services
                </a>
              </li>
              <li>
                <a href="#career" className="hover:opacity-75">
                  Career
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-75">
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className={`block rounded-lg px-6 py-2 font-semibold ${buttonClasses}`}
                >
                  Enquire Now
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

// Footer Component
const Footer = () => (
  <footer className="bg-[#4CAF4F] text-white pt-16 pb-8">
    <div className="container mx-auto px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <h4 className="font-bold text-base sm:text-lg md:text-xl mb-4">Reach us</h4>
          <div className="space-y-4 text-sm sm:text-base md:text-lg">
            <div className="flex items-center">
              <FontAwesomeIcon icon={faPhoneAlt} className="mr-3" />
              <span>+91 9840289462</span>
            </div>
            <div className="flex items-center">
              <FontAwesomeIcon icon={faEnvelope} className="mr-3" />
              <span>greenefx.media@gmail.com</span>
            </div>
            <div className="flex items-start">
              <FontAwesomeIcon icon={faMapMarkerAlt} className="mr-3 mt-1" />
              <span>
                #508, 1st Floor R.T.O Road, Sathuvachari Vellore-632009
              </span>
            </div>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-base sm:text-lg md:text-xl mb-4">Company</h4>
          <ul className="space-y-2 text-sm sm:text-base md:text-lg">
            <li>
              <a href="#" className="hover:underline">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-base sm:text-lg md:text-xl mb-4">Legal</h4>
          <ul className="space-y-2 text-sm sm:text-base md:text-lg">
            <li>
              <a href="#" className="hover:underline">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Terms & Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Terms of Use
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-base sm:text-lg md:text-xl mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm sm:text-base md:text-lg">
            <li>
              <a href="#" className="hover:underline">
                Downloads
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Forum
              </a>
            </li>
          </ul>
        </div>
        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h4 className="font-bold text-base sm:text-lg md:text-xl mb-4">Join Our YOUTUBE CHANNEL</h4>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-gray-700 text-white px-3 py-2 rounded-l-md focus:outline-none text-sm sm:text-base md:text-lg"
              />
              <button className="bg-gray-600 px-4 rounded-r-md hover:bg-gray-500">
                Subscribe
              </button>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-gray-400 mt-4">
              * Will send you weekly updates for your better business
              improvement.
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/20 mt-12 pt-6 text-center text-xs sm:text-sm md:text-base">
        <p>Copyright © 2025 GreenEFX . All rights reserved.</p>
      </div>
    </div>
  </footer>
);


// Main App Component
export const Service2 = () => {
  const [isHovered, setIsHovered] = useState(false);

  // Placeholder video embed details
  const videoId = "V1S0t4o7_9Q"; // Placeholder: A generic high-energy ad feel
  const videoTitle = "Introduction to My Creative Advertising Work";

  return (
    // Main container: Light background (gray-50), Dark text (gray-900)
    <>
    <Navbar/>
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
              Creative Advertising & Promotions
            </span>
            <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Ideas That{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-teal-600">
                Demand Attention
              </span>
              .
            </h2>
            <p className="text-gray-700 text-lg">
              Welcome to my portfolio. This 90-second video serves as a dynamic
              overview of my creative philosophy, my process for developing
              high-impact campaigns, and the measurable results I've delivered
              for global brands.
            </p>
            <button className="flex items-center space-x-2 px-6 py-3 mt-4 text-white bg-emerald-600 rounded-full font-bold shadow-lg hover:bg-emerald-700 transition duration-300 ease-in-out transform hover:scale-[1.02]">
              <span>View Full Case Studies</span>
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
                90 Sec Intro Video
              </div>
            </div>
          </div>
        </section>

        {/* Horizontal Divider */}
        <div className="py-4 border-t border-gray-200"></div>

        {/* Section 2: Core Expertise */}
        <section className="space-y-10">
          <h3 className="text-4xl font-bold text-center text-gray-900">
            My Creative Pillars
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Skill Card 1: Creative Concepting */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 hover:bg-emerald-50 transition duration-300 shadow-lg">
              <ZapIcon className="w-8 h-8 text-red-700 mb-4" />
              <h4 className="text-2xl font-semibold mb-2 text-gray-900">
                Concept & Ideation
              </h4>
              <p className="text-gray-600">
                Transforming market insights into disruptive, multi-platform
                creative concepts that resonate deeply with target audiences.
              </p>
            </div>

            {/* Skill Card 2: Strategic Planning */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 hover:bg-emerald-50 transition duration-300 shadow-lg">
              <TargetIcon className="w-8 h-8 text-teal-700 mb-4" />
              <h4 className="text-2xl font-semibold mb-2 text-gray-900">
                Promotion Strategy
              </h4>
              <p className="text-gray-600">
                Developing comprehensive promotional funnels and media plans,
                ensuring creative placement maximizes ROI and conversion goals.
              </p>
            </div>

            {/* Skill Card 3: Digital Execution */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 hover:bg-emerald-50 transition duration-300 shadow-lg">
              <MonitorIcon className="w-8 h-8 text-emerald-700 mb-4" />
              <h4 className="text-2xl font-semibold mb-2 text-gray-900">
                Digital & Social First
              </h4>
              <p className="text-gray-600">
                Expertise in creating thumb-stopping content optimized for all
                major digital channels, including TikTok, Instagram Reels, and
                programmatic ads.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Featured Campaigns */}
        <section id="work" className="space-y-10">
          <h3 className="text-4xl font-bold text-center text-gray-900">
            Featured Campaign Highlights
          </h3>

          <div className="grid grid-cols-1 gap-8">
            {campaignData.map((campaign, index) => (
              <div
                key={index}
                className="p-6 md:p-8 bg-white rounded-xl border border-gray-200 flex flex-col md:flex-row items-start md:items-center gap-6 shadow-lg hover:shadow-xl hover:border-emerald-600 transition duration-300"
              >
                <div
                  className={`p-4 rounded-lg flex-shrink-0 ${campaign.color.replace(
                    "text-",
                    "bg-"
                  )}/10`}
                >
                  <campaign.icon className={`w-8 h-8 ${campaign.color}`} />
                </div>
                <div className="flex-grow">
                  <h4 className="text-2xl font-bold text-gray-900 mb-1">
                    {campaign.title}
                  </h4>
                  <p className="text-gray-600">{campaign.description}</p>
                </div>
                <a
                  href="#details"
                  className="flex items-center text-sm font-medium text-emerald-600 hover:text-emerald-500 flex-shrink-0 transition"
                >
                  View Details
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

export default Service2;