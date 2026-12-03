
import "./App.css";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Immediately loaded components
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

// Performance Optimization - Route-Based Code Splitting
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Education = lazy(() => import("./pages/Education"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));
const AdminUsers = lazy(() => import("./pages/AdminUsers"));

// Authentication pages
const Signin = lazy(() => import("./pages/Signin"));
const Signup = lazy(() => import("./pages/Signup"));

function App() {
  return (
    <BrowserRouter>

      {/* Navigation bar appears on every page */}
      <Navbar />

      {/* Load page components only when needed */}
      <Suspense
        fallback={
          <p style={{ textAlign: "center", padding: "40px" }}>
            Loading page...
          </p>
        }
      >
        <Routes>
          {/* Portfolio pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />

          {/* Admin User Management */}
          <Route path="/admin/users" element={<AdminUsers />} />

          {/* Authentication routes */}
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </Suspense>

    </BrowserRouter>
  );
}

export default App;
