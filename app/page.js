"use client";

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Modal from "../components/Modal";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import HowIWork from "../components/HowIWork";
import Pricing from "../components/Pricing";
import Support from "../components/Support";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState(null);

  // Global scroll-reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all fade-in elements
    const elements = document.querySelectorAll(".fade-in, .fade-in-up");
    elements.forEach((el) => {
      // Ignore Hero items so they render instantly above the fold
      if (!el.closest(".hero-section")) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  // Scroll-spy observer for dynamic document titles (SEO-friendly section page titles)
  useEffect(() => {
    const sectionTitles = {
      hero: "Abhay | Custom Web Development & Business Solutions",
      about: "About Abhay | Custom Web Applications & Business Solutions",
      services: "Development Services | Business Websites & Custom Apps",
      portfolio: "Case Studies & Projects | Full Stack Development",
      "how-i-work": "How I Work | Step-by-Step Freelance Collaboration",
      pricing: "Fair, Transparent Pricing | Custom Software Development",
      support: "Post-Launch Support & Maintenance | Long-term Care",
      contact: "Start Your Project | Free Consultation Call",
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (sectionTitles[id]) {
              document.title = sectionTitles[id];
            }
          }
        });
      },
      { threshold: 0.25 }
    );

    const sections = ["hero", "about", "services", "portfolio", "how-i-work", "pricing", "support", "contact"];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleOpenModal = (content) => {
    setModalContent(content);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalContent(null);
  };

  return (
    <>
      {/* 1. Header Navigation */}
      <Navbar />

      <main style={{ paddingTop: '80px' }}>
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About Section */}
        <About />

        {/* 4. Skills Section */}
        <Skills />

        {/* 5. Services Section */}
        <Services onSelectService={handleOpenModal} />

        {/* 6. Portfolio Section */}
        <Portfolio onSelectProject={handleOpenModal} />

        {/* 7. How I Work Section */}
        <HowIWork />

        {/* 8. Pricing Section */}
        <Pricing />

        {/* Support & Maintenance Section */}
        <Support />

        {/* 9. Let's Build Your Next Project Banner */}
        <Testimonials />

        {/* 10. Contact Section */}
        <Contact />
      </main>

      {/* 9. Footer Details */}
      <Footer />

      {/* Floating WhatsApp CTA */}
      <FloatingWhatsApp />

      {/* 10. Dynamic Case Study / Service Modal details */}
      <Modal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        content={modalContent}
      />
    </>
  );
}
