// import React, { useEffect, useState, lazy, Suspense } from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/NavBar";
// import Footer from "./components/Footer";
// import Loader from "./components/Loader";
// import ScrollToTop from "./components/ScrollToTop"; // 👈 add this
// const Testimonial = lazy(() => import("./pages/Testimonials"));


// const Home = lazy(() => import("./pages/Home"));
// const About = lazy(() => import("./pages/About"));
// const Services = lazy(() => import("./pages/Services"));
// const ServicesLanding = lazy(() => import("./pages/ServicesLanding"));
// const ServiceDetail = lazy(() => import("./pages/ServicesDetails"));
// const Contact = lazy(() => import("./pages/Contact"));
// const NotFound = lazy(() => import("./pages/NotFound"));
// const CareerSection = lazy(() => import("./pages/Career"));
// // import Pages from "./pages/Pages";
// // import { Mission } from "./pages/Mission";
// // import Blog from "./pages/Blog";
// // import BlogSingle from "./pages/BlogSingle";

// // PROJECTS
// import ProjectsLanding from "./components/ProjectsLanding";
// import ProjectDetails from "./pages/ProjectDetails";
// // import Appointment from "./pages/Appointment";
// // import Pricing from "./pages/Pricing";
// // import OurTeam from "./pages/OurTeam";
// // import FAQSection from "./pages/FAQSection";

// export default function App() {
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 800);
//     return () => clearTimeout(timer);
//   }, []);

//   if (loading) return <Loader />;

//   return (
//     <div className="min-h-screen bg-white">
//       <Navbar />
//       <ScrollToTop /> {/* 👈 THIS IS THE MAGIC */}

//       <main>
//       <Suspense fallback={<Loader />}>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about-us" element={<About />} />
//           {/* <Route path="/mission" element={<Mission />} /> */}
//           <Route path='/careers' element={<CareerSection />} />

//           {/* SERVICES */}
//           <Route path="/services" element={<ServicesLanding />} />
//           <Route path="/services" element={<Services />}>
//             <Route path=":slug" element={<ServiceDetail />} />
//           </Route>

//           {/* PROJECTS */}
//            <Route path="/projects" element={<ProjectsLanding />} /> 
//           <Route path="/projects/:slug" element={<ProjectDetails />} /> 

//           {/* PAGES */}
//           {/* <Route path="/pages" element={<Pages />} /> */}
//           {/* <Route path="/appointment" element={<Appointment />} /> */}
//           {/* <Route path="/pricing" element={<Pricing />} /> */}
//           {/* <Route path="/team" element={<OurTeam />} /> */}
//           <Route path="/testimonial" element={<Testimonial />} />
//           {/* <Route path="/faq" element={<FAQSection />} /> */}

//           {/* <Route path="/blog" element={<Blog />} /> */}
//           {/* <Route path="/blog/:slug" element={<BlogSingle />} /> */}
//           <Route path="/contact" element={<Contact />} />
//            <Route path="*" element={<NotFound />} />
//         </Routes>
//         </Suspense>
//       </main>
//       <Footer />
//     </div>
//   );
// }


import React, { useEffect, useState, lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import ScrollToTop from "./components/ScrollToTop";

// Primary pages (Don't lazy load for better LCP)
import Home from "./pages/Home";
// import CaseStudies from "./pages/CaseStudies";
// import CaseStudyDetails from "./pages/CaseStudyDetails";

// Lazy Loaded Pages
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const ServicesLanding = lazy(() => import("./pages/ServicesLanding"));
const ServiceDetail = lazy(() => import("./pages/ServicesDetails"));
const Contact = lazy(() => import("./pages/Contact"));
const Testimonial = lazy(() => import("./pages/Testimonials"));
const CareerSection = lazy(() => import("./pages/Career"));
const ProjectsLanding = lazy(() => import("./components/ProjectsLanding"));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  const skipBootLoader =
    typeof navigator !== "undefined" && navigator.webdriver;

  const [loading, setLoading] = useState(!skipBootLoader);

  useEffect(() => {
    if (skipBootLoader) return;

    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [skipBootLoader]);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <ScrollToTop />

      <main className="flex-grow min-h-[70vh]">
        <Suspense fallback={<Loader />}>
          <Routes>
            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* About */}
            <Route path="/about-us" element={<About />} />

            {/* Careers */}
            <Route path="/careers" element={<CareerSection />} />

            {/* Case Studies
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route
              path="/case-studies/:slug"
              element={<CaseStudyDetails />}
            /> */}

            {/* Services */}
            <Route path="/services" element={<ServicesLanding />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/services/all" element={<Services />} />

            {/* Projects */}
            <Route path="/projects" element={<ProjectsLanding />} />
            <Route path="/projects/:slug" element={<ProjectDetails />} />

            {/* Testimonials */}
            <Route path="/testimonial" element={<Testimonial />} />

            {/* Contact */}
            <Route path="/contact" element={<Contact />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}