"use client";

export default function Support() {
  const whatsappUrl = "https://wa.me/919913238496?text=Hi%20Abhay%2C%20I%27d%20like%20to%20discuss%20maintenance%20and%20support%20options%20for%20my%20project.";

  const supportTiers = [
    {
      title: "Starter Website",
      duration: "15 Days Free Support",
      features: [
        "Bug Fixes",
        "Deployment Assistance",
        "Minor Content Updates"
      ],
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="2" y1="10" x2="22" y2="10"></line>
        </svg>
      )
    },
    {
      title: "Business Website",
      duration: "30 Days Free Support",
      features: [
        "Bug Fixes",
        "Performance Monitoring",
        "Deployment Support",
        "Minor Improvements"
      ],
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
        </svg>
      )
    },
    {
      title: "Management System",
      duration: "60 Days Free Support",
      features: [
        "Bug Fixes",
        "User Guidance",
        "Database Assistance",
        "Small Feature Adjustments"
      ],
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="9" y1="3" x2="9" y2="21"></line>
          <line x1="15" y1="3" x2="15" y2="21"></line>
          <line x1="3" y1="9" x2="21" y2="9"></line>
          <line x1="3" y1="15" x2="21" y2="15"></line>
        </svg>
      )
    },
    {
      title: "Custom Application",
      duration: "90 Days Free Support",
      features: [
        "Bug Fixes",
        "Technical Consultation",
        "Performance Optimization",
        "Minor Enhancements"
      ],
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
        </svg>
      )
    }
  ];

  const maintenanceOfferings = [
    "Security Updates",
    "Performance Monitoring",
    "Database Backups",
    "New Feature Development",
    "Technical Support"
  ];

  return (
    <section id="support" className="py-24 relative z-10">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Header */}
        <div className="mb-16 text-center fade-in-up">
          <h2 className="font-heading text-[36px] font-bold mb-3 text-primary-text">Post-Launch Support Included</h2>
          <p className="text-secondary-text text-lg max-w-[700px] mx-auto">
            I don&apos;t disappear after delivery. Every project includes a support period to ensure a smooth launch and successful operation.
          </p>
        </div>

        {/* Grid of 4 support cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {supportTiers.map((tier, idx) => (
            <div
              key={idx}
              className="bg-secondary-bg/60 border border-border-subtle rounded-3xl p-8 flex flex-col shadow-2xl transition-all duration-300 hover:border-brand-indigo/30 hover:-translate-y-1.5 fade-in-up"
            >
              <div className="w-12 h-12 rounded bg-brand-indigo/8 flex justify-center items-center text-brand-indigo mb-6">
                {tier.icon}
              </div>

              <h3 className="font-heading text-lg font-bold text-primary-text mb-1">{tier.title}</h3>
              <span className="text-brand-cyan text-sm font-semibold mb-6 block">{tier.duration}</span>

              <ul className="list-none pl-0 space-y-3.5 text-sm text-secondary-text border-t border-border-subtle pt-6">
                {tier.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex gap-2">
                    <svg className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Highlighted notice card below */}
        <div className="bg-gradient-to-br from-secondary-bg to-tertiary-bg border border-brand-indigo/30 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 fade-in-up">
          {/* Subtle glow effect */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-indigo/10 rounded-full filter blur-3xl pointer-events-none"></div>

          <div className="flex flex-col items-start max-w-[600px]">
            <span className="inline-block px-3 py-1 bg-brand-indigo/10 border border-brand-indigo/20 rounded-full text-xs font-semibold text-brand-indigo mb-4 uppercase tracking-wider">
              Ongoing Protection
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-primary-text mb-4">
              Need Ongoing Maintenance?
            </h3>
            <p className="text-secondary-text text-sm sm:text-base mb-6 leading-relaxed">
              Long-term maintenance plans are available based on project requirements to keep your system safe, up-to-date, and growing.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-primary-text">
              {maintenanceOfferings.map((item, mIdx) => (
                <div key={mIdx} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-cyan"></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="shrink-0 w-full lg:w-auto flex justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 text-xs sm:text-sm font-semibold rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 active:scale-98 bg-gradient-to-r from-brand-indigo to-brand-cyan text-white shadow-lg shadow-brand-indigo/25 hover:shadow-brand-indigo/40 hover:-translate-y-0.5 w-full lg:w-auto text-center"
            >
              <span>Discuss Maintenance Options</span>
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
