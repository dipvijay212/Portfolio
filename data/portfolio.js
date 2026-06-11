export const servicesData = {
    "business-websites": {
        id: "business-websites",
        category: "Service Details",
        title: "Business Websites",
        description: "High-converting, mobile-responsive websites tailored for small businesses, startups, and agencies to build trust and capture leads.",
        longDescription: "I design and develop custom, professional websites optimized to establish your business credibility and generate customer inquiries. Built on modern web standards with tailored layouts and fast loading times, I ensure your site functions flawlessly on mobile devices and stands out in search results.",
        features: [
            "Ultra-fast loading times to reduce bounce rates and retain visitors",
            "Fully mobile-responsive layout and typography matching your brand",
            "SEO-friendly semantic markup to help rank higher on Google search",
            "Integrated contact, booking, or subscription forms connected to email",
            "Modern typography, glassmorphism card styling, and subtle micro-animations"
        ],
        techStack: ["React.js", "Next.js", "Vanilla CSS", "HTML5", "Vercel"],
        timeline: "1 - 3 Weeks",
        deliverable: "Production ready code bundle, SEO configurations, contact forms, and automated cloud hosting deployment."
    },
    "custom-web-apps": {
        id: "custom-web-apps",
        category: "Service Details",
        title: "Custom Web Applications",
        description: "Bespoke full-stack web applications designed around your specific business operations to automate workflows and save overhead.",
        longDescription: "Replace expensive, rigid off-the-shelf subscriptions with proprietary software built exclusively for your operations. I build secure user portals, custom utility modules, and database structures that adapt exactly to how your team works, allowing you to scale without software licensing fees.",
        features: [
            "Tailored dashboards and data grids optimized for your team workflows",
            "Secure user authentication (JWT credentials, session cookies, OAuth integrations)",
            "Scalable database architecture and document schemas using MongoDB",
            "Interactive full-CRUD operations with clean server-side validations",
            "Robust state management using React Context API and custom hooks"
        ],
        techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose"],
        timeline: "4 - 8 Weeks",
        deliverable: "Web application deployment, database configurations, and admin training documentation."
    },
    "tuition-mgmt-systems": {
        id: "tuition-mgmt-systems",
        category: "Service Details",
        title: "Tuition Management Systems",
        description: "Specialized platforms for tutoring centers, academies, and coaches to manage student logs, class scheduling, and fee tracking.",
        longDescription: "Ditch manual spreadsheets and paper receipts. I build custom administration portals for educational centers to track student registration lists, log attendance, coordinate timetables without classroom double-booking, and send invoice reminders to parents.",
        features: [
            "Student and parent contact directories with history profiles",
            "Class and room scheduler with automatic booking collision warnings",
            "Fee tracking dashboard with digital invoice generation and receipt logs",
            "Teacher portal for tracking attendance, session notes, and student marks",
            "Automated email notifications and WhatsApp message link integrations"
        ],
        techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "CSS Variables"],
        timeline: "3 - 6 Weeks",
        deliverable: "Tuition management system deployment, user role keys, and system setup guide."
    },
    "admin-dashboards": {
        id: "admin-dashboards",
        category: "Service Details",
        title: "Admin Dashboards",
        description: "Centralized control panels aggregating business metrics into clean charts, search indexes, and downloadable audits.",
        longDescription: "Stop digging through scattered spreadsheets. I create visual administration dashboards that display real-time metrics, order pipelines, client logs, or team activities, allowing business owners to make quick, data-driven decisions.",
        features: [
            "Interactive visualization widgets using Recharts and Chart.js",
            "Role-based access permissions (Admin, Manager, Staff, Viewer levels)",
            "Global search parameters, data sorting, and pagination indexes",
            "Secure exports to Excel, CSV, and PDF formats for reporting",
            "Audit trails tracking user activity log details inside the database"
        ],
        techStack: ["React.js", "Node.js", "Express.js", "Recharts", "MongoDB"],
        timeline: "3 - 5 Weeks",
        deliverable: "Secure admin panel client, reporting server integrations, data exports, and audit setup."
    },
    "inventory-mgmt-systems": {
        id: "inventory-mgmt-systems",
        category: "Service Details",
        title: "Inventory Management Systems",
        description: "Automated stock databases with real-time capacity trackers, low-supply alerts, and supplier record books.",
        longDescription: "Protect your profit margins by avoiding stock shortages and capital lockups. I engineer inventory control suites that monitor items, maintain stock-level warnings, handle barcode reading inputs, and organize your supplier contact lists.",
        features: [
            "Real-time stock ledger auditing item check-in and check-out actions",
            "Automated low-inventory thresholds sending notification reminders",
            "Detailed item categorization tracking warehouse racks, batches, and suppliers",
            "Supplier directories linking products to delivery timelines",
            "Simulated barcode scanner configurations and search utilities"
        ],
        techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Nodemailer"],
        timeline: "3 - 6 Weeks",
        deliverable: "Inventory portal deployment, alert trigger keys, and hardware configuration instructions."
    },
    "api-development": {
        id: "api-development",
        category: "Service Details",
        title: "API Development & Integrations",
        description: "Secure, documented RESTful backends connecting your app with payment gateways, CRMs, and email service tools.",
        longDescription: "Connect your web platform with the external utilities that run your business. I program secure REST APIs equipped with JSON Web Token controls, request throttling to block malicious bots, and robust connections to Stripe, SendGrid, Twilio, or Google APIs.",
        features: [
            "Clean REST compliant routing schemas with standardized JSON replies",
            "Backend server safeguards (Helmet headers, CORS rules, rate limiters)",
            "Simulated Stripe payment processing and webhook controllers",
            "Seamless email (SendGrid) and communication API integrations",
            "Self-documenting API endpoints with downloadable Postman collections"
        ],
        techStack: ["Node.js", "Express.js", "MongoDB", "Postman", "JWT"],
        timeline: "2 - 4 Weeks",
        deliverable: "API backend server code, security key guidelines, and interactive Postman collections."
    }
};

export const projectsData = {
    "tuition-mgmt": {
        id: "tuition-mgmt",
        category: "systems",
        categoryLabel: "Management System",
        title: "Tuition Management System",
        overview: "A custom administration console for tutoring centers to catalog registrations, track fees, schedule classes, and send reports.",
        challenge: "A private academy with multiple centers was struggling with delayed fee collections and scheduling conflicts when booking classes across classrooms manually using spreadsheets.",
        solution: "Built a customized dashboard containing automated digital invoice generation, a room scheduler equipped with collision-detection parameters, and a student database tracking weekly test scores and parent contact logs.",
        features: [
            "Real-time calendar interface preventing classroom and teacher double-bookings",
            "Automated digital invoice dispatches and partial payment tracking ledgers",
            "Comprehensive student directories storing progress logs and parent contacts",
            "Teacher portal for submitting session attendance, grades, and feedback reports",
            "Quick-search indexers allowing staff to filter records instantly by grade or batch"
        ],
        techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Recharts"],
        clientResults: "Eliminated scheduling conflicts entirely and reduced pending fee tracking delays by 78% within two months of launch.",
        mockupClass: "tuition-mock",
        mockupUi: (
            <div className="flex flex-row h-full text-slate-400 text-[9px] font-sans">
                {/* Sidebar */}
                <div className="w-10 bg-slate-900 border-r border-slate-800/60 p-1 flex flex-col gap-2 shrink-0">
                    <div className="w-full h-1.5 bg-brand-indigo/30 rounded"></div>
                    <div className="w-full h-1 bg-slate-800 rounded"></div>
                    <div className="w-full h-1 bg-slate-800 rounded"></div>
                    <div className="w-full h-1 bg-slate-800 rounded"></div>
                </div>
                {/* Main Content */}
                <div className="flex-grow p-1.5 flex flex-col gap-1.5 bg-[#0d1321]">
                    {/* Header */}
                    <div className="flex justify-between items-center border-b border-slate-800/40 pb-1">
                        <span className="font-bold text-white text-[7px] truncate">Academy Hub</span>
                        <div className="w-12 h-2 bg-slate-900 border border-slate-800 rounded-sm"></div>
                    </div>
                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-1.5">
                        <div className="bg-[#151f32] p-1 rounded border border-slate-800/60 flex flex-col justify-center">
                            <span className="text-[5px] text-slate-500">Students</span>
                            <span className="font-bold text-[8px] text-brand-indigo leading-tight">248 Active</span>
                        </div>
                        <div className="bg-[#151f32] p-1 rounded border border-slate-800/60 flex flex-col justify-center">
                            <span className="text-[5px] text-slate-500">Pending Fees</span>
                            <span className="font-bold text-[8px] text-brand-cyan leading-tight">12 Accounts</span>
                        </div>
                    </div>
                    {/* List */}
                    <div className="bg-[#111927] p-1 rounded border border-slate-800/40 flex flex-col gap-1 grow justify-center">
                        <div className="flex justify-between items-center text-[6.5px] border-b border-slate-800/30 pb-0.5">
                            <span className="text-white font-medium truncate w-24">Maths Lab (Gr. 10)</span>
                            <span className="text-emerald-400 text-[5px] font-semibold bg-emerald-500/10 px-1 rounded">09:00 AM</span>
                        </div>
                        <div className="flex justify-between items-center text-[6.5px]">
                            <span className="text-white font-medium truncate w-24">Science Lab (Gr. 8)</span>
                            <span className="text-amber-400 text-[5px] font-semibold bg-amber-500/10 px-1 rounded">11:30 AM</span>
                        </div>
                    </div>
                </div>
            </div>
        )
    },
    "inventory-mgmt": {
        id: "inventory-mgmt",
        category: "systems",
        categoryLabel: "Management System",
        title: "Inventory Management System",
        overview: "A stock-tracking portal checking warehouses, monitoring shortages, and dispatching supplier notifications.",
        challenge: "Inaccurate, laggy manual stock audits led to critical supply shortages of fast-selling materials, halting operational lines and delaying customer shipments.",
        solution: "Developed a database-linked stock monitor with automated email warning triggers that notify suppliers when an item's volume drops below a specified threshold, plus exportable audit spreadsheets.",
        features: [
            "Real-time warehouse capacity indicators with graphical progress logs",
            "Automatic stock warning alerts dispatched to suppliers on inventory dips",
            "Structured catalog filters tracking item batches, locations, and purchase dates",
            "Transaction journals auditing which team member checked stock in or out",
            "One-click reports showing supply curves downloadable in CSV/PDF formats"
        ],
        techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Nodemailer"],
        clientResults: "Eliminated material stockouts entirely, saving warehouse team audit preparation times by 65%.",
        mockupClass: "inv-mock",
        mockupUi: (
            <div className="flex flex-row h-full text-slate-400 text-[9px] font-sans">
                {/* Sidebar */}
                <div className="w-8 bg-slate-900 border-r border-slate-800/60 p-1 flex flex-col gap-1.5 shrink-0">
                    <div className="w-full h-1 bg-brand-indigo/30 rounded"></div>
                    <div className="w-full h-1 bg-slate-800 rounded"></div>
                    <div className="w-full h-1 bg-slate-800 rounded"></div>
                </div>
                {/* Main content */}
                <div className="flex-grow p-1.5 flex flex-col gap-1.5 bg-[#0d1321]">
                    {/* Header */}
                    <div className="flex justify-between items-center">
                        <span className="font-bold text-white text-[7px]">Stock Audit</span>
                        <span className="text-[5px] text-brand-cyan px-1 bg-brand-cyan/10 border border-brand-cyan/20 rounded">Real-time</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="bg-[#151f32] p-1 rounded border border-slate-800/60 flex flex-col gap-0.5 justify-center">
                        <div className="flex justify-between text-[5px] leading-none mb-0.5">
                            <span>Warehouse Capacity</span>
                            <span className="text-white font-bold">82%</span>
                        </div>
                        <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                            <div className="w-[82%] h-full bg-gradient-to-r from-brand-indigo to-brand-cyan"></div>
                        </div>
                    </div>
                    {/* Table list */}
                    <div className="bg-[#111927] border border-slate-800/40 rounded flex flex-col text-[6px] grow justify-center">
                        <div className="grid grid-cols-3 bg-slate-900 p-0.5 font-bold text-white border-b border-slate-800/30">
                            <span>Item</span>
                            <span className="text-center">Qty</span>
                            <span className="text-right">Status</span>
                        </div>
                        <div className="grid grid-cols-3 p-0.5 border-b border-slate-800/20">
                            <span className="truncate">CPU i9</span>
                            <span className="text-center font-semibold text-white">45</span>
                            <span className="text-right text-emerald-400 font-bold">Good</span>
                        </div>
                        <div className="grid grid-cols-3 p-0.5">
                            <span className="truncate">RTX 4080</span>
                            <span className="text-center font-semibold text-white">2</span>
                            <span className="text-right text-rose-400 font-bold">Alert</span>
                        </div>
                    </div>
                </div>
            </div>
        )
    },
    "ecommerce": {
        id: "ecommerce",
        category: "fullstack",
        categoryLabel: "Full Stack",
        title: "E-Commerce Store",
        overview: "An interactive, ultra-fast web shop featuring local cart caching, product filters, and secure mock checkout gateways.",
        challenge: "Slow-loading off-the-shelf e-commerce templates caused high customer drop-off rates on mobile checkouts, dragging down sales volumes.",
        solution: "Built a custom lightweight React storefront that caches product collections on the client, utilizes zero page-refresh layouts, and integrates a secure Express-based Stripe card mockup.",
        features: [
            "Instant client-side item sorting and filter grids with no lag time",
            "Stateful product shopping cart persistent across browser refreshes",
            "Dedicated merchant analytics dashboard highlighting monthly revenue statistics",
            "Product rating modules and automated verification checkers for purchases",
            "Mobile-optimized secure checkout form simulator handling mock card tokens"
        ],
        techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe API"],
        clientResults: "Reduced mobile checkout abandonment rates by 35% and recorded a measurable boost in sales conversion counts.",
        mockupClass: "ecom-mock",
        mockupUi: (
            <div className="flex flex-col h-full bg-[#0d1321] text-slate-400 text-[9px] font-sans">
                {/* Shop Header */}
                <div className="h-5 bg-slate-900 border-b border-slate-800/60 px-2 flex justify-between items-center shrink-0">
                    <span className="font-bold text-white text-[7px] tracking-wide">QUANTUM STORE</span>
                    <div className="flex items-center gap-1">
                        <div className="w-10 h-1.5 bg-slate-800 rounded-sm"></div>
                        <div className="relative">
                            <svg className="w-3 h-3 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="9" cy="21" r="1"></circle>
                                <circle cx="20" cy="21" r="1"></circle>
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                            </svg>
                            <span className="absolute -top-1 -right-1 bg-brand-cyan text-slate-950 font-bold text-[4.5px] w-2 h-2 rounded-full flex items-center justify-center">3</span>
                        </div>
                    </div>
                </div>
                {/* Shop Categories & Items */}
                <div className="p-1.5 flex-grow flex flex-col gap-1.5 justify-between">
                    <div className="flex gap-1">
                        <span className="px-1 py-0.5 bg-brand-indigo text-white rounded-[2px] text-[5px]">All</span>
                        <span className="px-1 py-0.5 bg-slate-900 border border-slate-800 rounded-[2px] text-[5px]">Shoes</span>
                        <span className="px-1 py-0.5 bg-slate-900 border border-slate-800 rounded-[2px] text-[5px]">Apparel</span>
                    </div>
                    {/* Products Grid */}
                    <div className="grid grid-cols-2 gap-1.5">
                        {/* Prod 1 */}
                        <div className="bg-[#151f32] border border-slate-800/50 rounded p-1 flex flex-col gap-1">
                            <div className="h-10 bg-gradient-to-br from-indigo-500/10 to-cyan-500/20 rounded-sm flex items-center justify-center">
                                <svg className="w-3.5 h-3.5 text-brand-indigo/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                                </svg>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-white text-[6px] truncate">Quantum Bag</span>
                                <span className="text-[6px] text-brand-cyan font-bold">$89</span>
                            </div>
                        </div>
                        {/* Prod 2 */}
                        <div className="bg-[#151f32] border border-slate-800/50 rounded p-1 flex flex-col gap-1">
                            <div className="h-10 bg-gradient-to-br from-pink-500/10 to-purple-500/20 rounded-sm flex items-center justify-center">
                                <svg className="w-3.5 h-3.5 text-pink-500/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                                    <path d="M2 17l10 5 10-5"></path>
                                    <path d="M2 12l10 5 10-5"></path>
                                </svg>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-white text-[6px] truncate">Aero Jacket</span>
                                <span className="text-[6px] text-brand-cyan font-bold">$149</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    },
    "crm-system": {
        id: "crm-system",
        category: "systems",
        categoryLabel: "Management System",
        title: "CRM System",
        overview: "A custom lead tracking and client relationship portal featuring interactive pipelines, audit history, and alerts.",
        challenge: "A service agency had no single location to track communications, which resulted in missed deal renewals and lost customer follow-up opportunities.",
        solution: "Built a private client management console containing visual Kanban columns, interaction journals, notification engines, and secure contract attachment vaults.",
        features: [
            "Visual client pipeline board tracking states from initial lead to won contracts",
            "Timeline journal tracking client calls, email updates, and contract details",
            "Team manager dashboard reporting conversion figures and sales values",
            "Automatic notification flags reminding staff of upcoming review dates",
            "Secure system permissions safeguarding client phone numbers and directories"
        ],
        techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth"],
        clientResults: "Boosted sales pipeline visibility accuracy by 80% and helped team members secure deal closures 12% faster.",
        mockupClass: "crm-mock",
        mockupUi: (
            <div className="flex flex-col h-full bg-[#0d1321] text-slate-400 text-[9px] font-sans">
                {/* CRM Header */}
                <div className="h-5 bg-slate-900 border-b border-slate-800/60 px-2 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-brand-indigo rounded-sm"></div>
                        <span className="font-bold text-white text-[7px]">QuantumCRM</span>
                    </div>
                    <span className="text-[5.5px] font-medium text-slate-500">Active Deals</span>
                </div>
                {/* Kanban board */}
                <div className="p-1.5 flex-grow grid grid-cols-3 gap-1 bg-[#121824]/40">
                    {/* Col 1 */}
                    <div className="flex flex-col gap-1">
                        <div className="flex justify-between items-center bg-slate-900/60 px-1 py-0.5 rounded-sm">
                            <span className="font-bold text-white text-[5px] tracking-tight">LEADS</span>
                            <span className="text-[4.5px] text-slate-500 font-bold">1</span>
                        </div>
                        <div className="bg-[#151f32] border border-slate-800/60 rounded p-0.5 flex flex-col gap-0.5">
                            <span className="font-semibold text-white text-[5.5px] truncate">Acme Inc.</span>
                            <span className="text-[5.5px] text-brand-cyan font-bold">$12k</span>
                        </div>
                    </div>
                    {/* Col 2 */}
                    <div className="flex flex-col gap-1">
                        <div className="flex justify-between items-center bg-slate-900/60 px-1 py-0.5 rounded-sm">
                            <span className="font-bold text-white text-[5px] tracking-tight">CONTACT</span>
                            <span className="text-[4.5px] text-slate-500 font-bold">1</span>
                        </div>
                        <div className="bg-[#151f32] border border-slate-800/60 rounded p-0.5 flex flex-col gap-0.5">
                            <span className="font-semibold text-white text-[5.5px] truncate">Globex Co</span>
                            <span className="text-[5.5px] text-brand-cyan font-bold">$45k</span>
                        </div>
                    </div>
                    {/* Col 3 */}
                    <div className="flex flex-col gap-1">
                        <div className="flex justify-between items-center bg-slate-900/60 px-1 py-0.5 rounded-sm">
                            <span className="font-bold text-white text-[5px] tracking-tight">WON</span>
                            <span className="text-[4.5px] text-slate-500 font-bold">1</span>
                        </div>
                        <div className="bg-[#151f32] border border-emerald-500/20 rounded p-0.5 flex flex-col gap-0.5 border-l border-l-emerald-500">
                            <span className="font-semibold text-white text-[5.5px] truncate">Initech</span>
                            <span className="text-[5.5px] text-emerald-400 font-bold">$95k</span>
                        </div>
                    </div>
                </div>
            </div>
        )
    },
    "booking-system": {
        id: "booking-system",
        category: "fullstack",
        categoryLabel: "Full Stack",
        title: "Appointment Booking System",
        overview: "A timezone-aware scheduling engine with two-way calendar sync, email logs, and admin blocks.",
        challenge: "A medical clinic was getting duplicate client appointments and calendar booking overlap errors due to patients registering from different timezones.",
        solution: "Engineered a timezone-adaptive booking web interface connecting directly to an Express backend scheduler and syncing appointments to Google Calendar in real-time.",
        features: [
            "Time slot selector adapting dynamically to the visitor's local browser timezone",
            "Google Calendar API hooks to update calendars instantly on booking confirmation",
            "Automatic confirmation dispatch emails and instant cancellation web links",
            "Admin configuration panels setting daily working hours and booking blockouts",
            "Auditable list of scheduled bookings with filters and CSV download support"
        ],
        techStack: ["JavaScript (ES6)", "Node.js", "Express.js", "MongoDB", "Google Calendar API"],
        clientResults: "Overlapped bookings dropped to zero, and the clinic recorded a 40% reduction in customer booking cancellations.",
        mockupClass: "book-mock",
        mockupUi: (
            <div className="flex flex-row h-full text-slate-400 text-[9px] font-sans">
                {/* Calendar View */}
                <div className="w-1/2 p-1.5 bg-[#0d1321] border-r border-slate-800/60 flex flex-col gap-1 justify-center shrink-0">
                    <span className="font-bold text-white text-[7px] tracking-tight">June 2026</span>
                    <div className="grid grid-cols-7 gap-0.5 text-center text-[4.5px]">
                        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                            <span key={i} className="text-slate-500 font-bold">{d}</span>
                        ))}
                        {Array.from({ length: 21 }).map((_, i) => {
                            const isToday = i === 15;
                            const isBooked = i === 5 || i === 12 || i === 19;
                            return (
                                <span
                                    key={i}
                                    className={`w-3.5 h-3 flex items-center justify-center rounded-[1px] ${
                                        isToday 
                                            ? "bg-brand-indigo text-white font-bold" 
                                            : isBooked 
                                                ? "bg-slate-800/40 text-slate-600 line-through" 
                                                : "hover:bg-slate-800 text-slate-400 cursor-pointer"
                                    }`}
                                >
                                    {i + 1}
                                </span>
                            );
                        })}
                    </div>
                </div>
                {/* Booking Slots */}
                <div className="w-1/2 p-1.5 bg-[#121824] flex flex-col gap-1.5 justify-center">
                    <span className="font-bold text-white text-[7px]">Available Slots</span>
                    <div className="flex flex-col gap-1">
                        <div className="p-0.5 bg-brand-indigo/10 border border-brand-indigo/30 rounded text-[6px] text-white flex justify-between items-center leading-normal">
                            <span>09:30 AM</span>
                            <span className="text-[4px] uppercase font-bold text-brand-cyan">Selected</span>
                        </div>
                        <div className="p-0.5 bg-slate-900 border border-slate-800/60 rounded text-[6px] flex justify-between items-center leading-normal">
                            <span>11:00 AM</span>
                            <span className="text-[4px] text-slate-500">Free</span>
                        </div>
                        <div className="p-0.5 bg-slate-900 border border-slate-800/60 rounded text-[6px] flex justify-between items-center leading-normal">
                            <span>02:30 PM</span>
                            <span className="text-[4px] text-slate-500">Free</span>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
};
