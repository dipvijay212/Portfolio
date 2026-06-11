"use client";

export default function Pricing() {
  const tiers = [
    {
      name: "Starter Website",
      target: "Best for local businesses & tutors",
      price: "₹10,000",
      features: [
        "Single-page responsive layout",
        "Curated visual brand style",
        "Lead inquiry contact form",
        "Basic SEO optimization tag setup",
        "Cloud hosting setup (Vercel/Netlify)",
        "15 Days post-launch bug fixes"
      ],
      cta: "Start Starter Project",
      highlight: false
    },
    {
      name: "Business Website",
      target: "Best for startups & agencies",
      price: "₹25,000",
      features: [
        "Up to 5 custom-designed pages",
        "Custom CSS micro-interactions",
        "Advanced SEO & speed auditing",
        "Analytics & CRM form integrations",
        "Vercel deployment & custom domain",
        "30 Days post-launch support"
      ],
      cta: "Start Business Project",
      highlight: false
    },
    {
      name: "Management System",
      target: "Best for academies & operations",
      price: "₹50,000",
      features: [
        "Custom administrative dashboard",
        "Relational database schemas (MongoDB)",
        "Secure roles & login credentials",
        "Dynamic charts & CSV/PDF exports",
        "Nodemailer email alert systems",
        "60 Days dedicated technical support"
      ],
      cta: "Build Management System",
      highlight: true
    },
    {
      name: "Custom Application",
      target: "Best for complex SaaS & portals",
      price: "₹80,000",
      features: [
        "Bespoke React/Next.js client portals",
        "Scalable Express/Node.js API servers",
        "Secure Stripe payment simulations",
        "Third-party API webhook connections",
        "Production server builds (AWS/Render)",
        "90 Days long-term partner support"
      ],
      cta: "Build Custom Application",
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-alt-bg relative z-10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-16 text-center fade-in-up">
          <h2 className="font-heading text-[36px] font-bold mb-3 text-primary-text">Fair, Transparent Pricing</h2>
          <p className="text-secondary-text text-lg max-w-[600px] mx-auto">
            Bespoke systems built to fit your operational scale. Transparent &quot;Starting From&quot; packages with zero recurring fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`border rounded-3xl p-8 flex flex-col shadow-2xl transition-all duration-300 relative fade-in-up ${
                tier.highlight
                  ? "bg-secondary-bg border-brand-indigo/60 scale-[1.03] lg:translate-y-[-8px] shadow-brand-indigo/10"
                  : "bg-secondary-bg/60 border-border-subtle hover:border-brand-indigo/30 hover:scale-[1.01]"
              }`}
            >
              {tier.highlight && (
                <span className="absolute top-0 right-1/2 translate-x-1/2 translate-y-[-50%] bg-gradient-to-r from-brand-indigo to-brand-cyan text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </span>
              )}

              <div className="mb-6">
                <h3 className="font-heading text-xl font-bold text-primary-text mb-1">{tier.name}</h3>
                <span className="text-xs text-muted-text font-medium block h-8">{tier.target}</span>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-xs text-secondary-text font-semibold">Starting From</span>
                  <span className="text-3xl font-extrabold text-primary-text font-heading">{tier.price}</span>
                </div>
              </div>

              <ul className="list-none pl-0 space-y-3.5 mb-8 text-sm text-secondary-text flex-grow border-t border-border-subtle pt-6">
                {tier.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex gap-2">
                    <svg className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`py-3 px-4 rounded-xl text-center text-xs font-semibold cursor-pointer transition-all duration-200 active:scale-97 border block ${
                  tier.highlight
                    ? "bg-gradient-to-r from-brand-indigo to-brand-cyan text-white border-transparent shadow-lg shadow-brand-indigo/15 hover:shadow-brand-indigo/25 hover:-translate-y-0.5"
                    : "bg-tertiary-bg text-primary-text border-border-subtle hover:border-brand-indigo hover:bg-tertiary-bg/80"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center fade-in-up">
          <p className="text-secondary-text text-sm italic">
            Final pricing depends on project requirements, features, integrations, and timeline.
          </p>
        </div>
      </div>
    </section>
  );
}
