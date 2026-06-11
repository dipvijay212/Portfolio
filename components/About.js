export default function About() {
  return (
    <section id="about" className="py-24 bg-alt-bg relative z-10">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Header */}
        <div className="mb-16 text-center fade-in-up">
          <h2 className="font-heading text-[36px] font-bold mb-3 text-primary-text">About Me</h2>
          <p className="text-secondary-text text-lg max-w-[600px] mx-auto">
            Engineering robust custom software with polished, user-centric interfaces.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-16">
          {/* Left Column - Intro and Tech */}
          <div className="lg:col-span-7 flex flex-col justify-start fade-in-up">
            <div>
              <h3 className="font-heading text-2xl font-semibold mb-4 text-primary-text">
                Building Solutions Through Code
              </h3>
              <p className="text-secondary-text text-base leading-relaxed mb-5 mt-4">
                I am an independent Full Stack Developer specializing in building modern web applications, custom management systems, and automation tools. I focus on turning complex operational challenges into smooth, reliable, and user-friendly software.
              </p>
              <p className="text-secondary-text text-base leading-relaxed mb-6">
                By pairing clean code and secure APIs with intuitive UI designs, I create reliable digital solutions that grow alongside your business. My goal is to build practical tools that eliminate bottlenecks, save time, and streamline everyday tasks.
              </p>
            </div>

            {/* Tech Badges */}
            <div className="mt-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-indigo block mb-3">My Core Tech Stack</span>
              <div className="flex flex-wrap gap-2">
                {[
                  "React.js",
                  "Next.js",
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                  "MySQL",
                  "Redux Toolkit",
                  "REST APIs"
                ].map((tech) => (
                  <span key={tech} className="px-3.5 py-1.5 text-xs font-semibold bg-secondary-bg border border-border-subtle rounded-full text-secondary-text shadow-sm hover:border-brand-indigo hover:text-primary-text transition-all duration-200">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - My Journey & Capabilities */}
          <div className="lg:col-span-5 flex flex-col fade-in-up">
            <h3 className="font-heading text-2xl font-semibold mb-6 text-primary-text">My Journey</h3>
            <div className="relative pl-6 border-l border-border-subtle mt-4 mb-8">
              <div className="relative group">
                {/* Timeline node */}
                <div className="absolute top-[6px] left-[-31px] w-4.5 h-4.5 rounded-full bg-primary-bg border-2 border-brand-indigo z-10 transition-colors duration-200 group-hover:bg-brand-indigo"></div>
                <div className="mb-3">
                  <span className="text-xs font-semibold text-brand-cyan block mb-0.5">2025 – Present</span>
                  <h4 className="font-heading text-base font-semibold text-primary-text">Independent Developer</h4>
                </div>
                <p className="text-sm text-secondary-text leading-relaxed">
                  Focusing on end-to-end development, I design and build self-directed, real-world software projects. I constantly strengthen my expertise across frontend frameworks, backend architecture, database design, payment integrations, and cloud deployment.
                </p>
              </div>
            </div>

            <div className="mt-2">
              <h4 className="font-heading text-lg font-semibold mb-4 text-primary-text">Specialized Capabilities</h4>
              <ul className="list-none pl-0 space-y-3.5 text-sm text-secondary-text">
                {[
                  { title: "End-to-End APIs", desc: "Seamless payment gateway and third-party system integrations." },
                  { title: "Secure Databases", desc: "Logical schema design and optimization using MySQL & MongoDB." },
                  { title: "Interactive UIs", desc: "Responsive, state-managed interfaces built with React & Next.js." },
                  { title: "System Automation", desc: "Custom automated workflows, background jobs, and API tasks." }
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0 mt-2"></span>
                    <div>
                      <strong className="text-primary-text font-medium">{item.title}:</strong>{" "}
                      <span>{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 fade-in-up">
          {/* Card 1 */}
          <div className="bg-secondary-bg/60 border border-border-subtle rounded-3xl p-8 shadow-2xl transition-all duration-300 hover:border-brand-indigo/30 hover:-translate-y-1.5 flex flex-col">
            <div className="w-12 h-12 rounded-2xl bg-brand-indigo/8 flex justify-center items-center text-brand-indigo mb-6 shadow-inner">
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="2" y1="10" x2="22" y2="10"></line>
              </svg>
            </div>
            <h4 className="font-heading text-lg font-bold text-primary-text mb-4">Custom Web Apps</h4>
            <ul className="list-none pl-0 space-y-3.5 text-sm text-secondary-text">
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0"></span>
                <span>React & Next.js</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0"></span>
                <span>Responsive UI</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0"></span>
                <span>Modern Architecture</span>
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-secondary-bg/60 border border-border-subtle rounded-3xl p-8 shadow-2xl transition-all duration-300 hover:border-brand-indigo/30 hover:-translate-y-1.5 flex flex-col">
            <div className="w-12 h-12 rounded-2xl bg-brand-indigo/8 flex justify-center items-center text-brand-indigo mb-6 shadow-inner">
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10"></line>
                <line x1="12" y1="20" x2="12" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="14"></line>
              </svg>
            </div>
            <h4 className="font-heading text-lg font-bold text-primary-text mb-4">Admin Dashboards</h4>
            <ul className="list-none pl-0 space-y-3.5 text-sm text-secondary-text">
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0"></span>
                <span>Real-Time Data</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0"></span>
                <span>Analytics & Reports</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0"></span>
                <span>Business Insights</span>
              </li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="bg-secondary-bg/60 border border-border-subtle rounded-3xl p-8 shadow-2xl transition-all duration-300 hover:border-brand-indigo/30 hover:-translate-y-1.5 flex flex-col">
            <div className="w-12 h-12 rounded-2xl bg-brand-indigo/8 flex justify-center items-center text-brand-indigo mb-6 shadow-inner">
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="9" y1="3" x2="9" y2="21"></line>
                <line x1="15" y1="3" x2="15" y2="21"></line>
                <line x1="3" y1="9" x2="21" y2="9"></line>
                <line x1="3" y1="15" x2="21" y2="15"></line>
              </svg>
            </div>
            <h4 className="font-heading text-lg font-bold text-primary-text mb-4">Business Systems</h4>
            <ul className="list-none pl-0 space-y-3.5 text-sm text-secondary-text">
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0"></span>
                <span>Automation Tools</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0"></span>
                <span>Management Platforms</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0"></span>
                <span>Workflow Optimization</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
