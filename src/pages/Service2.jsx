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
  faArrowLeft, // Added from Service1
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
// The user's Service2.jsx used Link, so we keep it.
// Note: In a true single-page app build, this routing would be handled differently.
// For this single-file component, we'll keep the logic but Links may not function without a Router.
import { Link } from "react-router-dom";
import videoFile from "../assets/hero1.webm";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// --- Inline SVG Icons (from Service2) ---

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

// --- Data for Featured Campaigns (from Service2) ---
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

// --- Data for the portfolio videos (from Service1) ---
const portfolioVideos = [
  {
    id: "veX64abmeuQ", // Tears of Steel
    title: "Tears of Steel - Sci-Fi Short Film",
    description:
      "A showcase of advanced VFX, compositing, and 3D animation to create a compelling sci-fi narrative. This project involved a team of artists and developers pushing the boundaries of what is possible with open-source technology. The final result is a visually stunning short film that has been acclaimed at various festivals.",
    category: "VFX & Animation",
    image: "https://i.ytimg.com/vi/veX64abmeuQ/mqdefault.jpg", // Using direct mq image
  },
  {
    id: "f_ngITL9ku4", // Sintel
    title: "Sintel - Animated Fantasy Short Film",
    description:
      "A classic example of character animation and fantasy world-building using open-source tools. This emotional story showcases our expertise in character design, rigging, and animation, bringing a powerful narrative to life through compelling visuals.",
    category: "VFX & Animation",
    image: "https://i.ytimg.com/vi/f_ngITL9ku4/mqdefault.jpg", // Using direct mq image
  },
  {
    id: "EZ7VTKX7nC0", // Furniture
    title: "Modern Furniture Visualization",
    description:
      "Photorealistic 3D rendering and animation for a high-end furniture product line. We focused on capturing the intricate details of the materials, from the wood grain to the fabric textures, to create a truly immersive and realistic product showcase that helped the client boost their online sales significantly.",
    category: "3D Animation",
    image: "https://i.ytimg.com/vi/EZ7VTKX7nC0/mqdefault.jpg", // Placeholder, original path was local
  },
  {
    id: "Rj4snzWefn8", // Caminandes 2
    title: "Caminandes 2: Gran Dillama",
    description:
      "A fun and fast-paced animated short featuring a persistent llama and two pesky penguins. This project highlights our skills in comedic timing, character animation, and vibrant environment creation.",
    category: "VFX & Animation",
    image: "https://i.ytimg.com/vi/Rj4snzWefn8/mqdefault.jpg",
  },
  {
    id: "BBgghnQF6E4", // Cosmos Laundromat
    title: "Cosmos Laundromat - First Cycle",
    description:
      "A surreal and visually rich story of a depressed sheep who finds himself in a bizarre laundromat. This film showcases complex character performance, detailed texturing, and imaginative world-building.",
    category: "VFX & Animation",
    image: "https://i.ytimg.com/vi/BBgghnQF6E4/mqdefault.jpg",
  },
  {
    id: "m-h_A_m2KYA", // Glass Half
    title: "Glass Half - Animated Short",
    description:
      "A stylistic and minimalist animated short exploring different perspectives. This project demonstrates our versatility in animation styles, focusing on strong posing and expressive character acting.",
    category: "3D Animation",
    image: "https://i.ytimg.com/vi/m-h_A_m2KYA/mqdefault.jpg",
  },
  {
    id: "WhWc3b3KhnY", // Spring
    title: "Spring - Animated Fantasy Short",
    description:
      "A beautiful and poetic story of a young shepherd girl and her dog who face ancient spirits to bring about the change of seasons. Features stunning environment design and particle effects.",
    category: "VFX & Animation",
    image: "https://i.ytimg.com/vi/WhWc3b3KhnY/mqdefault.jpg",
  },
  {
    id: "HjHiC0mt4Ts", // Agent 327
    title: "Agent 327: Operation Barbershop",
    description:
      "An action-packed animated short based on the classic Dutch comic series. This film serves as a testbed for realistic character animation, complex action choreography, and detailed environment modeling.",
    category: "VFX & Animation",
    image: "https://i.ytimg.com/vi/HjHiC0mt4Ts/mqdefault.jpg",
  },
];

// --- Reusable Portfolio Card Component (from Service1) ---
const PortfolioCard = ({ video, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white rounded-xl shadow-lg overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300 ease-in-out border border-gray-100/50 h-full flex flex-col cursor-pointer"
  >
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
      <p className="text-gray-600 text-base leading-relaxed flex-grow line-clamp-3">
        {video.description}
      </p>
    </div>
  </div>
);

// --- NEW: View for the Video Detail Page (from Service1) ---
const VideoDetailPage = ({ video, allVideos, onVideoSelect, onGoBack }) => {
  // Filter out the current video to get the list of "other" videos
  const otherVideos = allVideos.filter((v) => v.id !== video.id);

  return (
    // Added pt-24/pt-32 to account for fixed navbar
    <div className="bg-white font-sans pt-24 md:pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* --- Back Button --- */}
        <button
          onClick={onGoBack}
          className="mb-8 inline-flex items-center text-lg text-green-600 hover:text-green-800 font-semibold transition-colors duration-300 group"
        >
          <FontAwesomeIcon
            icon={faArrowLeft}
            className="mr-2 transform group-hover:-translate-x-1 transition-transform"
          />
          Back to Portfolio
        </button>

        {/* --- Main Video and Description --- */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mb-16">
          {/* --- Video Player --- */}
          <div className="w-full lg:w-2/3">
            <div
              className="relative shadow-2xl rounded-lg overflow-hidden"
              style={{ paddingBottom: "56.25%" }}
            >
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&showinfo=0`}
                title={video.title}
                frameBorder="0" // Changed to 0
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          {/* --- Video Details --- */}
          <div className="w-full lg:w-1/3">
            <p className="text-sm font-semibold text-green-600 uppercase tracking-wider">
              {video.category}
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 my-3">
              {video.title}
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed">
              {video.description}
            </p>
          </div>
        </div>

        {/* --- More Videos Section --- */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-gray-200 pb-4">
            More Videos
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherVideos.map((v) => (
              // Using PortfolioCard again for consistency
              <PortfolioCard
                key={v.id}
                video={v}
                onClick={() => onVideoSelect(v)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- NEW: Portfolio Grid Section (modified from Service1's PortfolioGridView) ---
const PortfolioSection = ({ videos, onVideoSelect }) => {
  const filteredVideos = videos.filter(
    (video) =>
      video.category.toLowerCase().includes("3d animation") ||
      video.category.toLowerCase().includes("vfx")
  );

  return (
    // This is now a <section> intended to be placed *inside* the <main> tag
    <section className="container mx-auto px-4 md:px-6 lg:px-8 mt-16 md:mt-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          3D Animation & VFX Portfolio
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-600">
          A collection of our finest work in 3D animation and visual
          effects.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        {filteredVideos.map((video) => (
          <PortfolioCard
            key={video.id}
            video={video}
            onClick={() => onVideoSelect(video)}
          />
        ))}
      </div>
    </section>
  );
};

// --- Hero Section (from Service2) ---
// --- FIXED ---
const HeroSection = () => {
  return (
    <div className="relative h-screen flex items-center overflow-hidden">
      <video
        src={videoFile}
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 w-auto min-w-full min-h-full max-w-none"
      >
        {/* Fallback text */}
        Your browser does not support the video tag.
      </video>

      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent z-10"></div>

      <div className="relative z-20 container mx-auto px-4 md:px-8">
        <div className="max-w-2xl text-left text-white md:ml-10 lg:ml-20">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
            Next-Gen Visual Effects
            <br /> & 3D Animation
          </h1>
          <p className="text-lg md:text-2xl mb-10 max-w-xl">
            We craft breathtaking digital worlds and stunning visual effects that
            captivate audiences and elevate your story.
          </p>

          <div className="flex flex-col sm:flex-row justify-start gap-4">
            <a
              href="#"
              className="bg-green-600 hover:bg-green-700 text-white text-lg font-semibold px-8 py-4 rounded-lg transition-transform transform hover:scale-105"
            >
              Our Services
            </a>
            <a
              href="#"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white text-lg font-semibold px-8 py-4 rounded-lg transition-all"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Service2 Component (State Manager) ---
// --- FIXED ---
const Service2 = () => {
  // State to track which video is selected. null means grid view.
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Set the selected video, which will trigger the detail page view
  const handleVideoSelect = (video) => {
    setSelectedVideo(video);
    window.scrollTo(0, 0); // Scroll to top on new page view
  };

  // Go back to the grid view
  const handleGoBack = () => {
    setSelectedVideo(null);
  };

  return (
    <>
      <Navbar />

      {/* Conditionally render the grid or the detail page */}
      {selectedVideo ? (
        <VideoDetailPage
          video={selectedVideo}
          allVideos={portfolioVideos}
          onVideoSelect={handleVideoSelect} // Allows clicking related videos
          onGoBack={handleGoBack}
        />
      ) : (
        // This is the original content of Service2, now with the portfolio section added
        <div className="font-sans">
          <HeroSection />

          <main className="pt-16 pb-24 bg-gray-50">
            {/* Key Metrics Section (from Service2) */}
            <section className="container mx-auto px-4 md:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div className="p-4">
                  <h3 className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                    8K+
                  </h3>
                  <p className="text-gray-600 text-lg">Projects Completed</p>
                </div>
                <div className="p-4">
                  <h3 className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                    1.2K+
                  </h3>
                  <p className="text-gray-600 text-lg">Happy Clients</p>
                </div>
                <div className="p-4">
                  <h3 className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                    12+
                  </h3>
                  <p className="text-gray-600 text-lg">Years of Experience</p>
                </div>
                <div className="p-4">
                  <h3 className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                    30+
                  </h3>
                  <p className="text-gray-600 text-lg">Awards Won</p>
                </div>
              </div>
            </section>

            {/* --- NEWLY ADDED PORTFOLIO SECTION --- */}
            <PortfolioSection
              videos={portfolioVideos}
              onVideoSelect={handleVideoSelect}
            />

            {/* Featured Campaign Highlights (from Service2) */}
            <section className="container mx-auto px-4 md:px-6 lg:px-8 mt-16 md:mt-24">
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-10 text-center">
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
      )}
      <Footer />
    </>
  );
};

export default Service2;

