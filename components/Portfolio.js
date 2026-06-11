"use client";

import { useState } from "react";
import { projectsData } from "../data/portfolio";

export default function Portfolio({ onSelectProject }) {
  const [filter, setFilter] = useState("all");

  const filterButtons = [
    { value: "all", label: "All Projects" },
    { value: "fullstack", label: "Full Stack" },
    { value: "systems", label: "Management Systems" },
  ];

  const projects = Object.values(projectsData);
  const filteredProjects = projects.filter(
    (project) => filter === "all" || project.category === filter
  );

  return (
    <section id="portfolio" className="py-24 relative z-10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-16 text-center fade-in-up">
          <h2 className="font-heading text-[36px] font-bold mb-3 text-primary-text">Case Studies & Projects</h2>
          <p className="text-secondary-text text-lg max-w-[600px] mx-auto">Explore a selection of recent web portals, business utilities, and bespoke software solutions</p>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex justify-center mb-12 fade-in-up">
          <div className="bg-secondary-bg border border-border-subtle p-1.5 rounded-full flex gap-2 shadow-2xl" role="tablist">
            {filterButtons.map((btn) => (
              <button
                key={btn.value}
                className={`border-none text-sm font-semibold px-[22px] py-2.5 rounded-full cursor-pointer transition-all duration-200 ${
                  filter === btn.value 
                    ? "bg-brand-indigo text-white" 
                    : "bg-transparent text-secondary-text hover:text-primary-text"
                }`}
                onClick={() => setFilter(btn.value)}
                role="tab"
                aria-selected={filter === btn.value}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
        
        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 fade-in-up">
          {filteredProjects.map((project) => (
            <div
              className="bg-secondary-bg border border-border-subtle rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 flex flex-col group hover:-translate-y-2 hover:border-brand-indigo/25 hover:shadow-black/50"
              key={project.id}
              style={{ display: "flex" }}
            >
              <div className="relative h-[220px] bg-gradient-to-br from-tertiary-bg to-primary-bg overflow-hidden flex justify-center items-end border-b border-border-subtle">
                <div className={`w-[85%] h-[180px] bg-primary-bg rounded-t-lg border-x border-t border-border-subtle shadow-[0_-5px_20px_rgba(0,0,0,0.4)] p-1 transition-transform duration-300 group-hover:scale-[1.03] group-hover:-translate-y-1`}>
                  <div className="mockup-ui w-full h-full rounded-t flex flex-col overflow-hidden">
                    <div className="mockup-header h-[18px] bg-tertiary-bg flex items-center px-2 gap-1 border-b border-border-subtle">
                      <span className="circle-btn w-1.5 h-1.5 rounded-full bg-white/20"></span>
                      <span className="circle-btn w-1.5 h-1.5 rounded-full bg-white/20"></span>
                      <span className="circle-btn w-1.5 h-1.5 rounded-full bg-white/20"></span>
                    </div>
                    {project.mockupUi}
                  </div>
                </div>
                <span className="absolute top-4 left-4 bg-primary-bg/85 backdrop-blur border border-border-subtle text-brand-cyan px-3 py-1 text-xs font-semibold rounded-full">
                  {project.categoryLabel}
                </span>
              </div>
              <div className="p-7 flex flex-col grow">
                <h3 className="font-heading text-xl font-bold mb-3 text-primary-text">{project.title}</h3>
                <p className="text-secondary-text text-sm mb-4 leading-relaxed">{project.overview}</p>
                
                {/* Features Mini Checklist */}
                <ul className="mb-5 space-y-1.5 list-none">
                  {project.features.slice(0, 3).map((feat, idx) => (
                    <li key={idx} className="flex gap-2 text-xs text-secondary-text">
                      <svg className="w-3.5 h-3.5 text-brand-cyan shrink-0 mt-0.5" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" fill="none">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span className="truncate">{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="text-[11px] font-semibold bg-tertiary-bg text-secondary-text px-2.5 py-1 rounded border border-border-subtle">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <a
                    href={`https://github.com/dipvijay/${project.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-transparent border border-border-subtle hover:border-brand-indigo hover:bg-tertiary-bg text-primary-text py-2.5 px-3 text-xs font-semibold rounded flex items-center justify-center gap-1.5 transition-all duration-200"
                  >
                    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                    GitHub
                  </a>
                  <button
                    className="flex-1 bg-gradient-to-r from-brand-indigo to-brand-cyan hover:shadow-lg hover:shadow-brand-indigo/15 text-white py-2.5 px-3 text-xs font-semibold rounded flex items-center justify-center gap-1.5 transition-all duration-200 border-none cursor-pointer"
                    onClick={() => onSelectProject(project)}
                  >
                    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                    Live Demo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
