export default function Footer() {
  return (
    <footer className="bg-primary-bg border-t border-border-subtle py-20 relative z-10">
      <div className="mx-auto max-w-[1200px] px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 flex flex-col items-start">
          <span className="font-heading text-2xl font-extrabold mb-4 bg-gradient-to-r from-brand-indigo to-brand-cyan bg-clip-text text-transparent">
            &lt;Abhay /&gt;
          </span>
          <p className="text-secondary-text text-sm max-w-[340px] leading-relaxed">
            Custom Web Applications &bull; Business Systems &bull; Admin Dashboards
          </p>
          <p className="text-muted-text text-xs mt-3.5">
            Founded & Developed by Abhay
          </p>
        </div>
        <div className="lg:col-span-3 flex flex-col">
          <h4 className="font-heading text-base font-semibold mb-5 text-primary-text">Quick Access</h4>
          <ul className="list-none flex flex-col gap-3">
            <li><a href="#about" className="text-sm text-secondary-text hover:text-brand-indigo transition-colors duration-200">About Me</a></li>
            <li><a href="#services" className="text-sm text-secondary-text hover:text-brand-indigo transition-colors duration-200">Services Offered</a></li>
            <li><a href="#portfolio" className="text-sm text-secondary-text hover:text-brand-indigo transition-colors duration-200">Case Studies</a></li>
            <li><a href="#how-i-work" className="text-sm text-secondary-text hover:text-brand-indigo transition-colors duration-200">How We Work</a></li>
            <li><a href="#pricing" className="text-sm text-secondary-text hover:text-brand-indigo transition-colors duration-200">Pricing Packages</a></li>
          </ul>
        </div>
        <div className="lg:col-span-3 flex flex-col">
          <h4 className="font-heading text-base font-semibold mb-5 text-primary-text">Let&apos;s Chat</h4>
          <p className="text-sm text-secondary-text mb-5">Have an idea? Let&apos;s transform it into high-fidelity code.</p>
          <a
            href="#contact"
            className="inline-block text-brand-cyan text-sm font-semibold relative after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[1.5px] after:bg-brand-cyan after:transition-transform after:duration-200 after:origin-right hover:after:scale-x-0"
          >
            Get in Touch
          </a>
        </div>
      </div>
      <div className="border-t border-border-subtle mt-16 pt-8 text-center text-xs text-muted-text">
        <p>&copy; {new Date().getFullYear()} Abhay. Built with Next.js, React & Tailwind CSS v4. All rights reserved.</p>
      </div>
    </footer>
  );
}
