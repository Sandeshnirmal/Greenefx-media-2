import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Homepage from "./pages/Home.jsx";
import Course from "./pages/Courses.jsx";
import Service from "./pages/Service.jsx";
import ServiceDetail from "./pages/ServiceDetail.jsx";
import PortfolioPage from "./pages/Service1.jsx";
import Service2 from "./pages/Service2.jsx";
import GraphicDesign from "./pages/Service3.jsx";
import Blog from "./pages/Blog.jsx";


function App() {
  return (
    <Router>
      <Routes>
        {/* Route for the homepage */}
        <Route path="/" element={<Homepage />} />

        {/* Route for the course page */}
        <Route path="/courses" element={<Course />} />

        {/* Redirect from homepage to course page */}
        <Route
          path="/redirect-to-courses"
          element={<Navigate to="/courses" replace />}
        />
        <Route
          path="/services" element={<Service />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/creative_add" element={<Service2 />} />
        <Route path="/graphic_design" element={<GraphicDesign />} />
        <Route path="/blog" element={<Blog />} />

      </Routes>
    </Router>
  );
}

export default App;
