import { servicesData } from "../data/portfolio";

export default function Services({ onSelectService }) {
  const serviceIcons = {
    "business-websites": (
      <svg viewBox="0 0 24 24" width="30" height="30" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
    ),
    "custom-web-apps": (
      <svg viewBox="0 0 24 24" width="30" height="30" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="2" y1="10" x2="22" y2="10"></line>
        <polyline points="8 14 6 15.5 8 17"></polyline>
        <polyline points="16 14 18 15.5 16 17"></polyline>
        <line x1="13" y1="13.5" x2="11" y2="17.5"></line>
      </svg>
    ),
    "tuition-mgmt-systems": (
      <svg viewBox="0 0 24 24" width="30" height="30" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
        <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path>
      </svg>
    ),
    "admin-dashboards": (
      <svg viewBox="0 0 24 24" width="30" height="30" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"></line>
        <line x1="12" y1="20" x2="12" y2="4"></line>
        <line x1="6" y1="20" x2="6" y2="14"></line>
        <rect x="2" y="2" width="20" height="20" rx="2" ry="2"></rect>
      </svg>
    ),
    "inventory-mgmt-systems": (
      <svg viewBox="0 0 24 24" width="30" height="30" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="21 8 21 21 3 21 3 8"></polyline>
        <rect x="1" y="3" width="22" height="5"></rect>
        <line x1="10" y1="12" x2="14" y2="12"></line>
      </svg>
    ),
    "api-development": (
      <svg viewBox="0 0 24 24" width="30" height="30" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
        <line x1="6" y1="6" x2="6.01" y2="6"></line>
        <line x1="6" y1="18" x2="6.01" y2="18"></line>
        <line x1="20" y1="6" x2="20.01" y2="6"></line>
        <line x1="20" y1="18" x2="20.01" y2="18"></line>
      </svg>
    ),
  };

  return (
    <section id="services" className="py-24 bg-alt-bg relative z-10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-16 text-center fade-in-up">
          <h2 className="font-heading text-[36px] font-bold mb-3 text-primary-text">Our Services</h2>
          <p className="text-secondary-text text-lg max-w-[600px] mx-auto">Core services designed to power your next project or scale your current system</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.values(servicesData).map((service) => (
            <div
              className="bg-secondary-bg border border-border-subtle rounded-2xl p-10 shadow-2xl transition-all duration-300 cursor-pointer relative overflow-hidden group hover:-translate-y-1.5 hover:border-brand-indigo/30 hover:shadow-black/50 fade-in-up"
              key={service.id}
              onClick={() => onSelectService(service)}
            >
              {/* Highlight edge line */}
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-brand-indigo to-brand-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="w-[60px] h-[60px] rounded bg-brand-indigo/8 flex justify-center items-center text-brand-indigo mb-6 transition-all duration-300 group-hover:bg-brand-indigo group-hover:text-white">
                {serviceIcons[service.id]}
              </div>
              <h3 className="font-heading text-xl font-bold mb-4 text-primary-text">{service.title}</h3>
              <p className="text-secondary-text text-sm mb-6 leading-relaxed">{service.description}</p>
              <button className="bg-transparent border-none text-brand-cyan text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer p-0 transition-colors duration-200 group-hover:text-brand-indigo">
                Learn Details
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" className="transition-transform duration-200 group-hover:translate-x-1" style={{ marginLeft: "4px" }}>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
