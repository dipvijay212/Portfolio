"use client";

export default function Testimonials() {
  const whatsappUrl = "https://wa.me/919913238496?text=Hi%20Abhay%2C%20I%20saw%20your%20website%20and%20would%20like%20to%20discuss%20a%20project.";

  return (
    <section id="testimonials" className="py-24 bg-alt-bg relative z-10">
      <div className="mx-auto max-w-[900px] px-6">
        <div className="bg-gradient-to-br from-secondary-bg to-tertiary-bg border border-border-subtle rounded-3xl p-10 sm:p-16 shadow-2xl relative overflow-hidden text-center flex flex-col items-center fade-in-up">
          {/* Card ambient glows */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-indigo/10 rounded-full filter blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-cyan/10 rounded-full filter blur-3xl pointer-events-none"></div>

          {/* Badge */}
          <div className="inline-block px-4 py-1.5 bg-brand-cyan/10 border border-brand-cyan/25 rounded-full text-xs font-semibold text-brand-cyan mb-6">
            Collaboration & Partnership
          </div>

          {/* Headline */}
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[40px] font-bold mb-5 text-primary-text leading-tight max-w-[650px]">
            Let&apos;s Build Your <span className="bg-gradient-to-r from-brand-indigo to-brand-cyan bg-clip-text text-transparent">Next Project Together</span>
          </h2>

          {/* Description */}
          <p className="text-secondary-text text-base sm:text-lg mb-10 max-w-[600px] leading-relaxed">
            Whether you need a tuition portal, custom dashboard, stock tracker, or business website, I am available to help you build it from the ground up with clean code and robust security. Let&apos;s discuss your project goals.
          </p>

          {/* Call-to-action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <a
              href="#contact"
              className="px-8 py-4 text-[15px] font-semibold rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 active:scale-98 bg-gradient-to-r from-brand-indigo to-brand-cyan text-white shadow-lg shadow-brand-indigo/20 hover:shadow-xl hover:shadow-brand-indigo/35 hover:-translate-y-0.5"
            >
              <span>Schedule a Free Consultation</span>
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 text-[15px] font-semibold rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 active:scale-98 bg-transparent text-primary-text border border-border-subtle hover:border-brand-indigo hover:bg-tertiary-bg hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5 fill-[#25D366]" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.536 0 10.039-4.502 10.043-10.043.002-2.684-1.038-5.207-2.93-7.098C16.692 1.572 14.174.533 11.5.533c-5.54 0-10.043 4.503-10.046 10.043-.001 2.006.523 3.973 1.517 5.698l-.991 3.616 3.707-.972zm11.232-6.52c-.313-.156-1.85-.913-2.137-1.018-.287-.104-.497-.156-.706.156-.21.312-.812.989-.995 1.197-.182.208-.364.234-.677.078-.312-.156-1.32-.486-2.515-1.55-.93-.83-1.558-1.855-1.74-2.167-.183-.312-.02-.48.137-.636.14-.14.312-.364.47-.547.155-.182.208-.312.312-.52.104-.208.052-.39-.026-.546-.078-.156-.706-1.7-.966-2.326-.254-.61-.513-.526-.706-.536-.183-.01-.39-.01-.599-.01-.208 0-.547.078-.834.39-.287.312-1.096 1.072-1.096 2.613 0 1.542 1.12 3.03 1.277 3.238.156.208 2.205 3.367 5.342 4.723.746.323 1.329.516 1.783.66.75.238 1.432.205 1.97.125.602-.09 1.85-.757 2.112-1.484.26-.727.26-1.353.183-1.484-.078-.13-.287-.208-.6-.364z" />
              </svg>
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
