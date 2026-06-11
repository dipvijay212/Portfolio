export default function Hero() {
  return (
    <section id="hero" className="pt-16 pb-24 flex items-center relative overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full">
        <div className="lg:col-span-7 flex flex-col items-start text-left fade-in-up reveal">
          <div className="inline-block px-4 py-1.5 bg-brand-indigo/10 border border-brand-indigo/25 rounded-full text-xs font-semibold text-brand-indigo mb-6">
            Available for Freelance Projects
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.15] mb-6 text-primary-text">
            Building Modern <span className="bg-gradient-to-r from-brand-indigo to-brand-cyan bg-clip-text text-transparent">Business Solutions</span><br />
            <span className="block text-xl sm:text-2xl font-semibold text-secondary-text mt-3">
              Custom Websites, Admin Dashboards, and Business Management Systems for Startups and Growing Businesses
            </span>
          </h1>
          <p className="text-base sm:text-lg text-secondary-text mb-10 max-w-[600px] leading-relaxed">
            I help businesses streamline operations, improve efficiency, and scale through custom web applications built with modern technologies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-12">
            <a 
              href="#portfolio" 
              className="px-7 py-3.5 text-[15px] font-semibold rounded flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 active:scale-98 bg-gradient-to-r from-brand-indigo to-brand-cyan text-white shadow-lg shadow-brand-indigo/20 hover:shadow-xl hover:shadow-brand-indigo/35 hover:-translate-y-0.5"
            >
              <span>Explore Case Studies</span>
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a 
              href="#contact" 
              className="px-7 py-3.5 text-[15px] font-semibold rounded flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 active:scale-98 bg-transparent text-primary-text border border-border-subtle hover:border-brand-indigo hover:bg-tertiary-bg hover:-translate-y-0.5"
            >
              Free Project Consultation
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-muted-text">Find me on:</span>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded border border-border-subtle flex justify-center items-center text-secondary-text hover:text-brand-indigo hover:border-brand-indigo hover:bg-tertiary-bg hover:-translate-y-0.5 transition-all duration-200" aria-label="GitHub">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded border border-border-subtle flex justify-center items-center text-secondary-text hover:text-brand-indigo hover:border-brand-indigo hover:bg-tertiary-bg hover:-translate-y-0.5 transition-all duration-200" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded border border-border-subtle flex justify-center items-center text-secondary-text hover:text-brand-indigo hover:border-brand-indigo hover:bg-tertiary-bg hover:-translate-y-0.5 transition-all duration-200" aria-label="Twitter">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>
          </div>
        </div>
        <div className="lg:col-span-5 w-full flex justify-center fade-in reveal">
          <div className="relative w-full max-w-[450px]">
            <div className="bg-secondary-bg border border-border-subtle rounded-2xl shadow-2xl shadow-black/50 overflow-hidden w-full">
              <div className="bg-tertiary-bg px-[18px] py-3 flex items-center border-b border-border-subtle">
                <div className="w-3 h-3 rounded-full mr-2 bg-[#ff5f56]"></div>
                <div className="w-3 h-3 rounded-full mr-2 bg-[#ffbd2e]"></div>
                <div className="w-3 h-3 rounded-full mr-2 bg-[#27c93f]"></div>
                <span className="text-[13px] font-medium text-secondary-text mx-auto">stack.config.json</span>
              </div>
              <div className="p-6 font-mono text-sm overflow-x-auto text-primary-text">
                <pre><code>{`{
  `}
                  <span className="text-brand-cyan">&quot;name&quot;</span>{`: `}<span className="text-[#5cb85c]">&quot;Abhay&quot;</span>{`,
  `}
                  <span className="text-brand-cyan">&quot;role&quot;</span>{`: `}<span className="text-[#5cb85c]">&quot;Full Stack Architect&quot;</span>{`,
  `}
                  <span className="text-brand-cyan">&quot;frontend&quot;</span>{`: [
    `}<span className="text-[#5cb85c]">&quot;React.js&quot;</span>{`, `}<span className="text-[#5cb85c]">&quot;JavaScript&quot;</span>{`, `}<span className="text-[#5cb85c]">&quot;CSS/HTML&quot;</span>{`
  ],
  `}
                  <span className="text-brand-cyan">&quot;backend&quot;</span>{`: [
    `}<span className="text-[#5cb85c]">&quot;Node.js&quot;</span>{`, `}<span className="text-[#5cb85c]">&quot;Express.js&quot;</span>{`, `}<span className="text-[#5cb85c]">&quot;REST APIs&quot;</span>{`
  ],
  `}
                  <span className="text-brand-cyan">&quot;database&quot;</span>{`: `}<span className="text-[#5cb85c]">&quot;MongoDB&quot;</span>{`,
  `}
                  <span className="text-brand-cyan">&quot;status&quot;</span>{`: `}<span className="text-[#5cb85c]">&quot;Ready to Build&quot;</span>{`
}`}</code></pre>
              </div>
            </div>
            <div className="absolute w-14 h-14 bg-secondary-bg border border-border-subtle rounded shadow-2xl flex justify-center items-center top-[-20px] left-[-20px] floating-tech-react">
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="#00d8ff" fill="none" strokeWidth="2">
                <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(30, 12, 12)"></ellipse>
                <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(90, 12, 12)"></ellipse>
                <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(150, 12, 12)"></ellipse>
                <circle cx="12" cy="12" r="2" fill="#00d8ff"></circle>
              </svg>
            </div>
            <div className="absolute w-14 h-14 bg-secondary-bg border border-border-subtle rounded shadow-2xl flex justify-center items-center bottom-[30px] right-[-20px] floating-tech-node">
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="#43853d" fill="none" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
              </svg>
            </div>
            <div className="absolute w-14 h-14 bg-secondary-bg border border-border-subtle rounded shadow-2xl flex justify-center items-center bottom-[-20px] left-[40px] floating-tech-mongo">
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="#47a248" fill="none" strokeWidth="2">
                <path d="M12 2s-4 4-4 8c0 2.2 1.8 4 4 4s4-1.8 4-4c0-4-4-8-4-8z"></path>
                <path d="M12 14v8"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
