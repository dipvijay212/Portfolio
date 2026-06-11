"use client";

export default function Contact() {
  const whatsappUrl = "https://wa.me/919913238496?text=Hi%20Abhay%2C%20I%20saw%20your%20website%20and%20would%20like%20to%20discuss%20a%20project.";
  const emailUrl = "mailto:yourname@gmail.com?subject=Project%20Discussion&body=Hi%20Abhay%2C%20I%20saw%20your%20website%20and%20would%20like%20to%20discuss%20a%20project.";
  const linkedinUrl = "https://linkedin.com/in/username";

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="mx-auto max-w-[900px] px-6">
        <div className="bg-secondary-bg/50 backdrop-blur-xl border border-border-subtle rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden text-center flex flex-col items-center fade-in-up">
          
          {/* Subtle Ambient Card Glow */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-brand-indigo/15 rounded-full filter blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-brand-cyan/15 rounded-full filter blur-3xl pointer-events-none"></div>

          {/* Icon Badge */}
          <div className="mb-6 w-14 h-14 rounded-2xl bg-tertiary-bg border border-border-subtle flex items-center justify-center text-brand-indigo shadow-inner">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
          </div>

          {/* Heading */}
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[40px] font-bold mb-4 text-primary-text leading-tight max-w-[650px]">
            Start Your <span className="bg-gradient-to-r from-brand-indigo to-brand-cyan bg-clip-text text-transparent">Project</span>
          </h2>

          {/* Description */}
          <p className="text-secondary-text text-base sm:text-lg mb-12 max-w-[580px] leading-relaxed">
            Get a free consultation and discuss your project requirements. Select your preferred channel below to schedule a free 30-minute scoping call.
          </p>

          {/* Contact Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center">
            
            {/* WhatsApp (Primary CTA) */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#22c35e] text-white font-semibold py-3.5 px-7 rounded-2xl shadow-lg hover:shadow-[#25D366]/20 transition-all duration-300 hover:-translate-y-1 active:translate-y-0 w-full sm:w-auto border border-white/10"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.536 0 10.039-4.502 10.043-10.043.002-2.684-1.038-5.207-2.93-7.098C16.692 1.572 14.174.533 11.5.533c-5.54 0-10.043 4.503-10.046 10.043-.001 2.006.523 3.973 1.517 5.698l-.991 3.616 3.707-.972zm11.232-6.52c-.313-.156-1.85-.913-2.137-1.018-.287-.104-.497-.156-.706.156-.21.312-.812.989-.995 1.197-.182.208-.364.234-.677.078-.312-.156-1.32-.486-2.515-1.55-.93-.83-1.558-1.855-1.74-2.167-.183-.312-.02-.48.137-.636.14-.14.312-.364.47-.547.155-.182.208-.312.312-.52.104-.208.052-.39-.026-.546-.078-.156-.706-1.7-.966-2.326-.254-.61-.513-.526-.706-.536-.183-.01-.39-.01-.599-.01-.208 0-.547.078-.834.39-.287.312-1.096 1.072-1.096 2.613 0 1.542 1.12 3.03 1.277 3.238.156.208 2.205 3.367 5.342 4.723.746.323 1.329.516 1.783.66.75.238 1.432.205 1.97.125.602-.09 1.85-.757 2.112-1.484.26-.727.26-1.353.183-1.484-.078-.13-.287-.208-.6-.364z" />
              </svg>
              Consult via WhatsApp
            </a>

            {/* Email */}
            <a
              href={emailUrl}
              className="flex items-center justify-center gap-2.5 bg-tertiary-bg hover:bg-tertiary-bg/80 border border-border-subtle hover:border-brand-indigo/40 text-primary-text font-semibold py-3.5 px-7 rounded-2xl transition-all duration-300 hover:-translate-y-1 active:translate-y-0 w-full sm:w-auto shadow-lg hover:shadow-black/20"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              Consult via Email
            </a>

            {/* LinkedIn */}
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-[#0a66c2] hover:bg-[#084d93] text-white font-semibold py-3.5 px-7 rounded-2xl transition-all duration-300 hover:-translate-y-1 active:translate-y-0 w-full sm:w-auto shadow-lg hover:shadow-[#0a66c2]/20 border border-white/10"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              Consult via LinkedIn
            </a>

          </div>

          {/* Direct availability status */}
          <div className="mt-10 flex items-center gap-2.5 text-xs font-semibold text-secondary-text bg-tertiary-bg/40 px-4 py-2 rounded-full border border-border-subtle">
            <span className="w-2 h-2 rounded-full bg-active-green animate-pulse"></span>
            <span>Currently open for new freelance projects & contracts</span>
          </div>

        </div>
      </div>
    </section>
  );
}
