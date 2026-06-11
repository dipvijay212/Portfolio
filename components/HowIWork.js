"use client";

export default function HowIWork() {
  const steps = [
    {
      number: "01",
      title: "Requirement Discussion",
      description: "We align on your business goals, target audience, operational bottlenecks, and list exact feature scopes.",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      )
    },
    {
      number: "02",
      title: "Planning & Design",
      description: "We map out relational database schemas, design interactive user flows, and compile project milestone schedules.",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9"></path>
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
        </svg>
      )
    },
    {
      number: "03",
      title: "Development Sprints",
      description: "We write clean, modular code (React, Next.js, Express, Node.js) with custom CSS interfaces in scheduled sprints.",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      )
    },
    {
      number: "04",
      title: "Testing & Validation",
      description: "We execute secure request audits, form validations, data collision tests, and mobile layout reviews.",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      )
    },
    {
      number: "05",
      title: "Deployment & SEO",
      description: "We configure production server bundles, hook up custom domains, setup databases, and complete search indexing tags.",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
      )
    },
    {
      number: "06",
      title: "Long-Term Support",
      description: "We provide direct post-launch system updates, database backups, security patches, and structural maintenance.",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <circle cx="12" cy="12" r="3"></circle>
        </svg>
      )
    }
  ];

  return (
    <section id="how-i-work" className="py-24 relative z-10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-16 text-center fade-in-up">
          <h2 className="font-heading text-[36px] font-bold mb-3 text-primary-text">How We Work</h2>
          <p className="text-secondary-text text-lg max-w-[600px] mx-auto">
            A structured, step-by-step collaboration process engineered to deliver high-quality custom systems on schedule.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-secondary-bg border border-border-subtle rounded-2xl p-8 shadow-2xl relative overflow-hidden group hover:border-brand-indigo/35 hover:-translate-y-1.5 transition-all duration-300 fade-in-up"
            >
              {/* Highlight number index */}
              <span className="absolute top-4 right-6 text-6xl font-extrabold text-brand-indigo/5 select-none font-heading group-hover:text-brand-indigo/10 transition-colors duration-300">
                {step.number}
              </span>

              <div className="w-[50px] h-[50px] rounded bg-brand-indigo/8 flex justify-center items-center text-brand-indigo mb-6 group-hover:bg-brand-indigo group-hover:text-white transition-all duration-300">
                {step.icon}
              </div>

              <h3 className="font-heading text-lg font-bold mb-3 text-primary-text">{step.title}</h3>
              <p className="text-secondary-text text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
