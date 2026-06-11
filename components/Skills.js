"use client";

import { useEffect, useRef, useState } from "react";

export default function Skills() {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) observer.disconnect();
    };
  }, []);

  const frontendSkills = [
    { name: "React.js", progress: "95%" },
    { name: "JavaScript (ES6+)", progress: "90%" },
    { name: "HTML5 & CSS3 (Grid/Flex)", progress: "95%" },
  ];

  const backendSkills = [
    { name: "Node.js", progress: "90%" },
    { name: "Express.js", progress: "92%" },
    { name: "MongoDB", progress: "88%" },
  ];

  return (
    <section id="skills" className="py-24 relative z-10" ref={sectionRef}>
      <div className="mx-auto max-w-[900px] px-6">
        <div className="mb-16 text-center fade-in-up">
          <h2 className="font-heading text-[36px] font-bold mb-3 text-primary-text">Our Technical Stack</h2>
          <p className="text-secondary-text text-lg max-w-[600px] mx-auto">The tools and technologies we leverage to build robust digital solutions</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-secondary-bg border border-border-subtle rounded-2xl p-8 shadow-2xl fade-in-up">
            <div className="flex items-center gap-3 mb-7 pb-4 border-b border-border-subtle">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" className="text-brand-indigo">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
              <h3 className="font-heading text-xl font-semibold text-primary-text">Frontend Architecture</h3>
            </div>
            <div className="flex flex-col gap-5">
              {frontendSkills.map((skill) => (
                <div className="w-full" key={skill.name}>
                  <div className="flex justify-between text-sm font-medium text-secondary-text mb-2">
                    <span>{skill.name}</span>
                    <span className="text-brand-indigo font-bold">{skill.progress}</span>
                  </div>
                  <div className="w-full h-2 bg-tertiary-bg rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-indigo to-brand-cyan rounded-full transition-all duration-1000 ease-out"
                      style={{ width: animate ? skill.progress : "0%" }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-secondary-bg border border-border-subtle rounded-2xl p-8 shadow-2xl fade-in-up">
            <div className="flex items-center gap-3 mb-7 pb-4 border-b border-border-subtle">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" className="text-brand-indigo">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                <line x1="6" y1="6" x2="6.01" y2="6"></line>
                <line x1="6" y1="18" x2="6.01" y2="18"></line>
              </svg>
              <h3 className="font-heading text-xl font-semibold text-primary-text">Backend & Databases</h3>
            </div>
            <div className="flex flex-col gap-5">
              {backendSkills.map((skill) => (
                <div className="w-full" key={skill.name}>
                  <div className="flex justify-between text-sm font-medium text-secondary-text mb-2">
                    <span>{skill.name}</span>
                    <span className="text-brand-indigo font-bold">{skill.progress}</span>
                  </div>
                  <div className="w-full h-2 bg-tertiary-bg rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-indigo to-brand-cyan rounded-full transition-all duration-1000 ease-out"
                      style={{ width: animate ? skill.progress : "0%" }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
