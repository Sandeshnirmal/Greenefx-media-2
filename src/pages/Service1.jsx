import React, { useState, useEffect, useRef } from "react";
// Removed Link import as it's not used in this single-file structure
// import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhoneAlt,
  faEnvelope,
  faMapMarkerAlt,
  faArrowLeft, // Added for back button
} from "@fortawesome/free-solid-svg-icons";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
// Removed brand icons as they weren't used in the footer
// import {
//   faTwitter,
//   faInstagram,
// } from "@fortawesome/free-brands-svg-icons";
// Removed gsap as the modal animation is no longer used
// import { gsap } from "gsap";

// --- Data for the portfolio videos (Expanded) ---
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

// --- Reusable Portfolio Card Component ---
// Now accepts an onClick prop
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

// --- View for the Portfolio Grid ---
// Simplified to only show the grid
const PortfolioGridView = ({ videos, onVideoSelect }) => {
  const filteredVideos = videos.filter(
    (video) =>
      video.category.toLowerCase().includes("3d animation") ||
      video.category.toLowerCase().includes("vfx")
  );

  return (
    <div className="bg-gray-50 font-sans">
      <main className="pt-32 pb-20 md:pt-40 md:pb-28 px-4">
        <div className="container mx-auto">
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
        </div>
      </main>
    </div>
  );
};

// --- NEW: View for the Video Detail Page ---
const VideoDetailPage = ({ video, allVideos, onVideoSelect, onGoBack }) => {
  // Filter out the current video to get the list of "other" videos
  const otherVideos = allVideos.filter((v) => v.id !== video.id);

  return (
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

// --- Main Service1 Component (State Manager) ---
export default function Service1() {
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
      <Navbar theme='light' />
      {/* Conditionally render the grid or the detail page */}
      {selectedVideo ? (
        <VideoDetailPage
          video={selectedVideo}
          allVideos={portfolioVideos}
          onVideoSelect={handleVideoSelect} // Allows clicking related videos
          onGoBack={handleGoBack}
        />
      ) : (
        <PortfolioGridView
          videos={portfolioVideos}
          onVideoSelect={handleVideoSelect}
        />
      )}
      <Footer />
    </>
  );
}
