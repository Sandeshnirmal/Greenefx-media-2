import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// FAKE ICONS FOR DEMONSTRATION - In a real app, you would import these from a library like react-icons
const FaChevronLeft = () => <i className="fas fa-chevron-left"></i>;
const FaChevronRight = () => <i className="fas fa-chevron-right"></i>;
const FaArrowRight = () => <i className="fas fa-arrow-right-long"></i>;
const FaSearch = () => <i className="fas fa-search"></i>;

// --- BLOG PAGE COMPONENTS & DATA ---

const blogPosts = [
  {
    featured: true,
    title:
      "The Magic Behind the Movies: An Introduction to Visual Effects (VFX)",
    category: "VFX",
    date: "September 18, 2025",
    author: "GreenEFX Media",
    image: "/assets/blog-vfx.png",
    excerpt:
      "Ever wondered how filmmakers create breathtaking fantasy worlds and explosive action sequences? Dive into the world of VFX and discover the technology and artistry that brings imagination to life on the big screen, right here in Vellore.",
  },
  {
    title: "From Sketch to Screen: The Process of 3D Animation",
    category: "3D Animation",
    date: "September 15, 2025",
    author: "Admin",
    image: "/assets/blog-3d-animation.png",
    excerpt:
      "Explore the fascinating journey of a 3D character, from initial concept art to a fully rendered animation. We break down the steps like modeling, rigging, and texturing.",
  },
  {
    title: "5 Basic Principles of Graphic Design for Beginners",
    category: "Graphic Design",
    date: "September 10, 2025",
    author: "Admin",
    image: "/assets/blog-graphic-design.png",
    excerpt:
      "Good design is about effective communication. Learn the five fundamental principles—hierarchy, contrast, repetition, proximity, and white space—to elevate your design skills.",
  },
  {
    title: "2D vs. 3D Animation: Which is Right for Your Project?",
    category: "Animation",
    date: "September 5, 2025",
    author: "Admin",
    image: "/assets/blog-2d-vs-3d.png",
    excerpt:
      "Both 2D and 3D animation have unique strengths. This guide will help you understand the key differences in workflow, cost, and final aesthetic to make the right choice.",
  },
  {
    title:
      "Unlocking Your Potential: Why Basic Computer Skills Matter More Than Ever",
    category: "Computer Basics",
    date: "September 1, 2025",
    author: "Admin",
    image: "/assets/blog-computer-basics.png",
    excerpt:
      "In today's digital world, foundational computer skills are non-negotiable. Learn why mastering the basics is the first step towards a successful career in tech and design.",
  },
];

const FeaturedPost = ({ post, onClick }) => (
  <div onClick={() => onClick(post)} className="mb-16 group cursor-pointer">
    <div className="bg-white rounded-xl shadow-2xl overflow-hidden lg:flex transition-all duration-300 group-hover:shadow-green-200 group-hover:-translate-y-1">
      <div className="lg:w-3/5">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-64 lg:h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://placehold.co/800x600/e2e8f0/333333?text=Featured+Image";
          }}
        />
      </div>
      <div className="p-8 lg:w-2/5 flex flex-col justify-center">
        <p className="text-sm text-green-500 font-semibold">{post.category}</p>
        <h2 className="text-3xl font-bold text-gray-900 my-3 group-hover:text-green-600 transition-colors duration-300">
          {post.title}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">{post.excerpt}</p>
        <div className="text-green-600 font-semibold">
          Read More{" "}
          <FaArrowRight className="inline-block ml-1 group-hover:ml-2 transition-all duration-300" />
        </div>
        <div className="text-sm text-gray-500 mt-6">
          <span>By {post.author}</span> &middot; <span>{post.date}</span>
        </div>
      </div>
    </div>
  </div>
);

const PostCard = ({ post, onClick }) => (
  <div onClick={() => onClick(post)} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col group cursor-pointer transition-all duration-300 hover:shadow-green-200 hover:-translate-y-1">
    <img
      src={post.image}
      alt={post.title}
      className="w-full h-48 object-cover"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src =
          "https://placehold.co/400x300/e2e8f0/333333?text=Article+Image";
      }}
    />
    <div className="p-6 flex flex-col flex-grow">
      <p className="text-sm text-green-500 font-semibold">{post.category}</p>
      <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3 group-hover:text-green-600 transition-colors duration-300">
        {post.title}
      </h3>
      <p className="text-gray-600 leading-relaxed flex-grow">{post.excerpt}</p>
      <div className="mt-4">
        <div className="text-green-600 font-semibold">
          Read More{" "}
          <FaArrowRight className="inline-block ml-1 group-hover:ml-2 transition-all duration-300" />
        </div>
      </div>
    </div>
  </div>
);

const PostModal = ({ post, onClose }) => {
  if (!post) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-64 object-cover rounded-t-xl"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/800x400/e2e8f0/333333?text=Article+Image";
            }}
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full p-2 text-gray-800 hover:bg-gray-200 transition-all"
            aria-label="Close post"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <div className="p-8">
          <p className="text-sm text-green-500 font-semibold">{post.category}</p>
          <h2 className="text-3xl font-bold text-gray-900 my-3">{post.title}</h2>
          <div className="text-sm text-gray-500 mb-6">
            <span>By {post.author}</span> &middot; <span>{post.date}</span>
          </div>
          <div className="prose max-w-none text-gray-700 leading-relaxed">
            {post.excerpt}
            <p className="mt-4">This is where the full blog post content would go. For this demo, we are just showing the excerpt again. The full content would be fetched from a CMS or a database and could include rich text, images, and more.</p>
            <p>{post.excerpt}</p>
          </div>
        </div>
      </div>
    </div>
  );
};


const SidebarWidget = ({ title, children }) => (
  <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
    <h3 className="font-bold text-xl text-gray-800 border-b pb-3 mb-4">
      {title}
    </h3>
    {children}
  </div>
);

const BlogPage = ({ navigateTo, theme }) => {
  const [selectedPost, setSelectedPost] = useState(null);
  const featuredPost = blogPosts.find((p) => p.featured);
  const otherPosts = blogPosts.filter((p) => !p.featured);
  const categories = [...new Set(blogPosts.map((p) => p.category))];
  const recentPosts = blogPosts.slice(0, 3);

  const openPost = (post) => setSelectedPost(post);
  const closePost = () => setSelectedPost(null);

  return (
    <>
      <Navbar navigateTo={navigateTo} theme={theme} />
      <div className="pt-24 bg-gray-50">
        <div className="container mx-auto px-6 py-12">
          <header className="text-center mb-16">
            <h1 className="text-5xl font-extrabold text-gray-900 font-poppins">
              Our Blog
            </h1>
            <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
              Insights, tutorials, and news from the world of digital arts and
              animation.
            </p>
          </header>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content */}
            <div className="w-full lg:w-2/3">
              {featuredPost && <FeaturedPost post={featuredPost} onClick={openPost} />}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {otherPosts.map((post) => (
                  <PostCard key={post.title} post={post} onClick={openPost} />
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="w-full lg:w-1/3">
              <SidebarWidget title="Search">
                <div className="flex">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full border border-gray-300 rounded-l-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <button className="bg-green-500 text-white px-4 rounded-r-md hover:bg-green-600">
                    <FaSearch />
                  </button>
                </div>
              </SidebarWidget>
              <SidebarWidget title="Categories">
                <ul className="space-y-2">
                  {categories.map((cat) => (
                    <li key={cat}>
                      <a
                        href="#"
                        className="text-gray-700 hover:text-green-600 hover:underline"
                      >
                        {cat}
                      </a>
                    </li>
                  ))}
                </ul>
              </SidebarWidget>
              <SidebarWidget title="Recent Posts">
                <ul className="space-y-4">
                  {recentPosts.map((post) => (
                    <li
                      key={post.title}
                      className="flex items-center space-x-4"
                    >
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-16 h-16 object-cover rounded-md"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src =
                            "https://placehold.co/64x64/e2e8f0/333333?text=...";
                        }}
                      />
                      <div>
                        <a
                          href="#"
                          className="font-semibold text-gray-800 hover:text-green-600 hover:underline"
                        >
                          {post.title}
                        </a>
                        <p className="text-sm text-gray-500">{post.date}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </SidebarWidget>
            </aside>
          </div>
        </div>
      </div>
      <Footer />
      <PostModal post={selectedPost} onClose={closePost} />
    </>
  );
};

// --- MAIN APP COMPONENT ---

export default function blog() {
  const [currentPage, setCurrentPage] = useState("blog"); // Default to blog page

  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  // In a real app, you would use a router. For this environment, we'll simulate page changes.
  // For now, only the blog page is fully implemented. A real Homepage component would be needed.
  const Homepage = ({ navigateTo, theme }) => (
    <div>
      <Navbar navigateTo={navigateTo} theme={theme} />
      <div className="pt-24 text-center">
        <h1 className="text-4xl font-bold">Homepage Placeholder</h1>
        <p className="mt-4">
          This is the homepage. Click "Blog" in the nav to see the blog page.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {currentPage === "home" && <Homepage navigateTo={navigateTo} theme="dark" />}
      {currentPage === "blog" && <BlogPage navigateTo={navigateTo} theme="light" />}
    </>
  );
}
