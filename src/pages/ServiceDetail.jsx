import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhoneAlt,
  faEnvelope,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";

//Navbar Component (Copied from Service.jsx, consider creating a shared component)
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
  const textClasses = navState.top ? "text-white" : "text-black";
  const buttonClasses = navState.top
    ? "border-white-500 text-white-500 hover:border-green-500 hover:bg-green-500 hover:text-white"
    : "border-green-500 text-green-500 hover:bg-green-500 hover:text-white";
  const mobileMenuButtonClasses = navState.top ? "text-white" : "text-black";

  return (
    <nav className={navClasses}>
      <div className="ml-[10%] mr-[10%] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-evenly items-center ">
          <div className="flex-shrink-0 ">
            <img
              src="/src/assets/Gefx_logo.webp"
              alt="Greens Logo"
              className="h-[4vw] min-h-[6vh]  w-auto transition-all duration-300"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://placehold.co/150x50/transparent/333333?text=Logo";
              }}
            />
          </div>
          <ul
            className={`hidden md:flex items-center text-[1.4vw] lg:space-x-10 font-semibold ${textClasses}`}
          >
            <li>
              <Link
                to="/"
                className="hover:opacity-75 transition-opacity"
              >
                About
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:opacity-75">
                Service
              </Link></li>
            <li>
              <Link
                to="/courses"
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
              <Link to="/Portfolio" className="hover:opacity-75">
                Blog
              </Link>
            </li>
          </ul>
          <a
            href="/#contact"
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
                  href="/#contact"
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

// Footer Component (Copied from Service.jsx, consider creating a shared component)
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

const ServiceDetail = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await axios.get(
          `http://127.0.0.1:8000/api/services/${id}/`
        );
        setService(response.data);
        setCurrentVideoIndex(0); // Reset index when service changes
      } catch (err) {
        setError("Failed to fetch service details. Please try again later.");
        console.error(`Error fetching service with id ${id}:`, err);
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id]);

  const handleNextVideo = () => {
    if (service && service.show_reel_videos) {
      setCurrentVideoIndex((prevIndex) =>
        (prevIndex + 1) % service.show_reel_videos.length
      );
    }
  };

  const handlePrevVideo = () => {
    if (service && service.show_reel_videos) {
      setCurrentVideoIndex((prevIndex) =>
        (prevIndex - 1 + service.show_reel_videos.length) %
        service.show_reel_videos.length
      );
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-xl">
        Loading service details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen text-xl text-red-600">
        {error}
      </div>
    );
  }

  if (!service) {
    return (
      <div className="flex justify-center items-center min-h-screen text-xl">
        Service not found.
      </div>
    );
  }

  // Helper to extract YouTube video ID
  // Helper to extract YouTube video ID
  const getYouTubeVideoId = (url) => {
    if (!url) return null;
    const match = url.match(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com|youtu\.be)\/(?:watch\?v=|embed\/|v\/|)([\w-]{11})(?:\S+)?/);
    return match ? match[1] : null;
  };

  const currentVideo =
    service && service.show_reel_videos && service.show_reel_videos.length > 0
      ? service.show_reel_videos[currentVideoIndex]
      : null;
  const currentVideoId = currentVideo ? getYouTubeVideoId(currentVideo.video_url) : null;


  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <Navbar />

      <section className="relative bg-gray-900 text-white py-32 md:py-48 px-4 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url(${service.image || 'https://placehold.co/1920x1080/0a0a0a/333333?text=Service'})`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/80 to-gray-900"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tighter mb-4">
            {service.title}
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-8">
            {service.description}
          </p>
        </div>
      </section>

      <main className="py-20 md:py-28 px-4">
        <div className="container mx-auto">
          {service.detail && (
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 text-center">
                Detailed Information
              </h2>
              <p className="max-w-4xl mx-auto text-lg text-gray-700 leading-relaxed">
                {service.detail}
              </p>
            </div>
          )}

          {currentVideoId && (
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 text-center">
                Show Reel
              </h2>
              <div className="relative max-w-5xl mx-auto">
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full rounded-lg shadow-xl"
                    src={`https://www.youtube.com/embed/${currentVideoId}?autoplay=0&rel=0&showinfo=0`}
                    title={currentVideo.caption || `${service.title} Show Reel`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                {currentVideo.caption && (
                  <p className="text-center text-gray-600 text-md mt-2">
                    {currentVideo.caption}
                  </p>
                )}
                {service.show_reel_videos.length > 1 && (
                  <div className="flex justify-between mt-4">
                    <button
                      onClick={handlePrevVideo}
                      className="bg-green-500 text-white font-bold px-6 py-2 rounded-full hover:bg-green-600 transition-colors duration-300"
                    >
                      Previous
                    </button>
                    <button
                      onClick={handleNextVideo}
                      className="bg-green-500 text-white font-bold px-6 py-2 rounded-full hover:bg-green-600 transition-colors duration-300"
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ServiceDetail;
