import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhoneAlt,
  faEnvelope,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";
import {
  faTwitter,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { gsap } from "gsap";

// Data for the portfolio videos
const portfolioVideos = [
  {
    id: "veX64abmeuQ", // Example: Blender Open Movie
    title: "Tears of Steel - Sci-Fi Short Film",
    description:
      "A showcase of advanced VFX, compositing, and 3D animation to create a compelling sci-fi narrative. This project involved a team of artists and developers pushing the boundaries of what is possible with open-source technology. The final result is a visually stunning short film that has been acclaimed at various festivals.",
    category: "VFX & Animation",
    image: "/src/assets/mqdefault_6s.webp",
  },
  {
    id: "f_ngITL9ku4", // Example: Blender Open Movie
    title: "Sintel - Animated Fantasy Short Film",
    description:
      "A classic example of character animation and fantasy world-building using open-source tools. This emotional story showcases our expertise in character design, rigging, and animation, bringing a powerful narrative to life through compelling visuals.",
    category: "VFX & Animation",
    image: "/src/assets/mqdefault_6s.webp",
  },
  {
    id: "EZ7VTKX7nC0", // Example: Product Visualization
    title: "Modern Furniture Visualization",
    description:
      "Photorealistic 3D rendering and animation for a high-end furniture product line. We focused on capturing the intricate details of the materials, from the wood grain to the fabric textures, to create a truly immersive and realistic product showcase that helped the client boost their online sales significantly.",
    category: "3D Animation",
    image: "/src/assets/3d_2.webp",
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
        <div className="conatiner flex justify-evenly items-center ">
          <div className="flex-shrink-0 ">
            <img
              src="/src/assets/Gefx_logo.webp"
              alt="Greens Logo"
              className="h-12 md:h-16 transition-all duration-300"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://placehold.co/150x50/transparent/333333?text=Logo";
              }}
            />
          </div>
          <ul
            className={`hidden md:flex items-center text-lg lg:space-x-10 font-semibold ${textClasses}`}
          >
            <li>
                <Link to="/" className="hover:opacity-75 transition-opacity">About</Link>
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
              <Link to="/services" className="hover:opacity-75">
                Service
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

// Reusable component for a single portfolio video card in the grid
const PortfolioCard = ({ video }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300 ease-in-out border border-gray-100/50 h-full flex flex-col">
    <div className="relative">
      <img
        src={video.image}
        alt={video.title}
        className="w-full aspect-video object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src =
            "https://placehold.co/600x400/cccccc/333333?text=Video";
        }}
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-16 w-16 text-white opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
            clipRule="evenodd"
          />
        </svg>
      </div>
    </div>
    <div className="p-6 flex-grow flex flex-col">
      <p className="text-sm font-semibold text-green-600 uppercase tracking-wider">
        {video.category}
      </p>
      <h3 className="text-xl font-bold text-gray-800 mt-2 mb-3">
        {video.title}
      </h3>
      <p className="text-gray-600 text-base leading-relaxed flex-grow">
        {video.description}
      </p>
    </div>
  </div>
);

// View for displaying the grid of all portfolio items
const PortfolioGridView = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const modalContentRef = useRef(null);

  // GSAP animation for the modal
  useEffect(() => {
    if (selectedVideo && modalContentRef.current) {
      gsap.fromTo(
        modalContentRef.current,
        {
          boxShadow: "1 2 3 3px rgba(76, 175, 79, 0.7)",
        },
        {
          boxShadow: "0 0 20px 10px rgba(76, 175, 79, 0)",
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        }
      );
    }
  }, [selectedVideo]);

  const filteredVideos = portfolioVideos.filter(video =>
    video.category.toLowerCase().includes('3d animation') ||
    video.category.toLowerCase().includes('vfx')
  );

  const openModal = (video) => {
    setSelectedVideo(video);
  };

  const closeModal = () => {
    setSelectedVideo(null);
  };

  return (
    <div className="bg-gray-50 font-sans">
      <main className="pt-32 pb-20 md:pt-40 md:pb-28 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              3D Animation & VFX Portfolio
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-gray-600">
              A collection of our finest work in 3D animation and visual effects.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {filteredVideos.map((video) => (
              <div
                key={video.id}
                className="no-underline h-full cursor-pointer"
                onClick={() => openModal(video)}
              >
                <PortfolioCard video={video} />
              </div>
            ))}
          </div>
        </div>
      </main>

      {selectedVideo && (
        <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
            <div ref={modalContentRef} className="relative w-full h-full flex items-center justify-center">
                <button
                    onClick={closeModal}
                    className="absolute top-5 right-5 text-gray-800 text-4xl z-20"
                >
                    &times;
                </button>

                <div className="max-w-7xl w-full mx-auto p-4 md:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
                    <div className="lg:col-span-3 relative" style={{ paddingBottom: "56.25%" }}>
                        <iframe
                            className="absolute top-0 left-0 w-full h-full rounded-lg shadow-2xl"
                            src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1&rel=0&showinfo=0`}
                            title={selectedVideo.title}
                            frameBorder="1"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                    <div className="lg:col-span-2 text-gray-800">
                        <p className="text-sm font-semibold text-green-600 uppercase tracking-wider">
                            {selectedVideo.category}
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold my-3">{selectedVideo.title}</h2>
                        <p className="text-gray-600 text-lg leading-relaxed">{selectedVideo.description}</p>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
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

export default function Service1() {
  return (
    <>
      <Navbar />
      <PortfolioGridView />
      <Footer />
    </>
  );
}
