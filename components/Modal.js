"use client";

import { useEffect, useRef } from "react";

export default function Modal({ isOpen, onClose, content }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.classList.add("overflow-hidden");
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("overflow-hidden");
    };
  }, [isOpen, onClose]);

  if (!isOpen || !content) return null;

  const isProject = "challenge" in content;

  return (
    <div
      className="fixed inset-0 w-full h-full bg-[#0b0f19]/85 backdrop-blur-lg z-[2000] flex justify-center items-center p-6 transition-all duration-300 active"
      onClick={(e) => {
        if (e.target.classList.contains("fixed")) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="bg-secondary-bg border border-border-subtle rounded-3xl shadow-[0_30px_60px_-15px_rgba(2,6,23,0.8)] w-full max-w-[800px] max-h-[85vh] overflow-y-auto relative transition-all duration-300 scale-100 translate-y-0 p-8 sm:p-12" 
        ref={modalRef}
      >
        <button 
          className="absolute top-6 right-6 bg-tertiary-bg border border-border-subtle text-primary-text w-10 h-10 rounded-full flex justify-center items-center cursor-pointer z-10 transition-all duration-200 hover:border-brand-indigo hover:text-brand-indigo hover:rotate-90 outline-none" 
          onClick={onClose} 
          aria-label="Close Modal"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        <div>
          <div className="mb-8">
            <span className="inline-block px-3 py-1 bg-brand-cyan/10 border border-brand-cyan/20 rounded-full text-xs font-semibold text-brand-cyan mb-4">
              {isProject ? content.categoryLabel : content.category}
            </span>
            <h3 className="font-heading text-3xl font-bold leading-tight text-primary-text">{content.title}</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-8">
              {isProject ? (
                <>
                  <h4 className="font-heading text-lg font-semibold mb-3 mt-6 text-primary-text first:mt-0">Overview</h4>
                  <p className="text-secondary-text text-[15px] mb-4 leading-relaxed">{content.overview}</p>

                  <h4 className="font-heading text-lg font-semibold mb-3 mt-6 text-primary-text">The Challenge</h4>
                  <p className="text-secondary-text text-[15px] mb-4 leading-relaxed">{content.challenge}</p>

                  <h4 className="font-heading text-lg font-semibold mb-3 mt-6 text-primary-text">The Engineered Solution</h4>
                  <p className="text-secondary-text text-[15px] mb-4 leading-relaxed">{content.solution}</p>

                  <h4 className="font-heading text-lg font-semibold mb-3 mt-6 text-primary-text">Key System Capabilities</h4>
                  <ul className="list-none flex flex-col gap-3">
                    {content.features.map((f, idx) => (
                      <li key={idx} className="flex gap-2.5 text-sm text-secondary-text">
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          fill="none"
                          className="shrink-0 text-active-green mt-1"
                        >
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <h4 className="font-heading text-lg font-semibold mb-3 mt-6 text-primary-text first:mt-0">Service Outline</h4>
                  <p className="text-secondary-text text-[15px] mb-4 leading-relaxed">{content.longDescription}</p>

                  <h4 className="font-heading text-lg font-semibold mb-3 mt-6 text-primary-text">What&apos;s Included</h4>
                  <ul className="list-none flex flex-col gap-3">
                    {content.features.map((f, idx) => (
                      <li key={idx} className="flex gap-2.5 text-sm text-secondary-text">
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          fill="none"
                          className="shrink-0 text-active-green mt-1"
                        >
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="md:col-span-4 bg-tertiary-bg border border-border-subtle rounded-2xl p-6 h-fit">
              <h4 className="font-heading text-xs font-semibold mb-4 text-primary-text uppercase tracking-wider">{isProject ? "Project Scope" : "Details"}</h4>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col">
                  <span className="text-[11px] text-muted-text font-medium">
                    {isProject ? "Client Focus" : "Est. Timeline"}
                  </span>
                  <span className="text-xs font-semibold text-primary-text">
                    {isProject ? `${content.categoryLabel} Integration` : content.timeline}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-muted-text font-medium">
                    {isProject ? "Tech Stack" : "Technologies"}
                  </span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {content.techStack.map((tech) => (
                      <span key={tech} className="text-[11px] bg-secondary-bg border border-border-subtle px-2 py-1 rounded text-secondary-text font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col border-t border-border-subtle pt-4">
                  <span className="text-[11px] text-muted-text font-medium" style={{ color: "var(--color-brand-cyan)", fontWeight: "600" }}>
                    {isProject ? "Key Deliverable Result" : "Core Deliverable"}
                  </span>
                  <span className="text-xs font-medium text-secondary-text mt-1 leading-relaxed">
                    {isProject ? content.clientResults : content.deliverable}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
