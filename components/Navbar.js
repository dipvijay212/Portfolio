"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [theme, setTheme] = useState("dark");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  const applyTheme = (themeName) => {
    const body = document.body;
    if (themeName === "light") {
      body.classList.remove("dark-theme");
      body.classList.add("light-theme");
    } else {
      body.classList.remove("light-theme");
      body.classList.add("dark-theme");
    }
  };

  // Load and apply theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const initialTheme = savedTheme || (prefersLight ? "light" : "dark");

    setTimeout(() => {
      setTheme(initialTheme);
      applyTheme(initialTheme);
    }, 0);
  }, []);

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["about", "skills", "services", "portfolio", "how-i-work", "pricing", "support", "contact"];
      const scrollPosition = window.scrollY + 120; // Offset for navbar height

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    applyTheme(newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    if (!mobileMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    document.body.classList.remove("overflow-hidden");
  };

  const navLinks = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "how-i-work", label: "How We Work" },
    { id: "pricing", label: "Pricing" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[1000] border-b border-border-subtle bg-secondary-bg/85 backdrop-blur-md transition-all duration-300 ${scrolled ? "shadow-lg shadow-black/10 h-16" : "h-20"
          }`}
        id="navbar"
      >
        <div className="mx-auto max-w-[1200px] px-6 flex justify-between items-center h-full">
          <a href="#hero" className="flex items-center" onClick={closeMobileMenu}>
            <span className="text-2xl font-heading font-extrabold tracking-wider bg-gradient-to-r from-brand-indigo to-brand-cyan bg-clip-text text-transparent hover:opacity-85 transition-opacity duration-200">
              &lt;Abhay /&gt;
            </span>
          </a>

          <nav className="hidden md:block">
            <ul className="flex list-none gap-8">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`text-[15px] font-medium py-2 relative transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-gradient-to-r after:from-brand-indigo after:to-brand-cyan after:transition-all after:duration-300 hover:text-primary-text ${activeSection === link.id
                      ? "text-primary-text after:w-full"
                      : "text-secondary-text after:w-0 hover:after:w-full"
                      }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              id="theme-toggle"
              className="bg-transparent border border-border-subtle text-primary-text w-11 h-11 rounded flex justify-center items-center cursor-pointer overflow-hidden transition-all duration-200 hover:border-brand-indigo hover:bg-tertiary-bg relative"
              onClick={toggleTheme}
              aria-label="Toggle Theme"
            >
              <svg
                className={`transition-all duration-300 absolute w-6 h-6 ${theme === "dark" ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"
                  }`}
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
              <svg
                className={`transition-all duration-300 absolute w-6 h-6 ${theme === "light" ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-50"
                  }`}
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            </button>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-btn"
              className={`md:hidden bg-transparent border-none cursor-pointer flex flex-col justify-between w-6 h-[18px] z-[1001] outline-none`}
              onClick={toggleMobileMenu}
              aria-label="Toggle Mobile Menu"
            >
              <span className={`w-full h-[2px] bg-primary-text rounded-full transition-all duration-300 origin-left ${mobileMenuOpen ? "rotate-45 translate-x-[2px] -translate-y-[1px]" : ""}`}></span>
              <span className={`w-full h-[2px] bg-primary-text rounded-full transition-all duration-300 ${mobileMenuOpen ? "opacity-0 scale-0" : ""}`}></span>
              <span className={`w-full h-[2px] bg-primary-text rounded-full transition-all duration-300 origin-left ${mobileMenuOpen ? "-rotate-45 translate-x-[2px] translate-y-[1px]" : ""}`}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <div
        className={`fixed top-0 w-4/5 max-w-[400px] h-screen bg-secondary-bg border-l border-border-subtle z-[999] px-10 pt-[120px] pb-10 flex flex-col shadow-2xl transition-all duration-300 ${mobileMenuOpen ? "right-0" : "right-[-100%]"
          }`}
        id="mobile-nav-overlay"
      >
        <nav className="w-full">
          <ul className="list-none flex flex-col gap-6">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`text-xl font-heading font-semibold block transition-colors duration-200 ${activeSection === link.id ? "text-brand-indigo" : "text-secondary-text hover:text-brand-indigo"
                    }`}
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
