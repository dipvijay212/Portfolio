import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://yourdomain.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abhay | Custom Web Development & Business Solutions",
    template: "%s | Abhay Portfolio",
  },
  description: "Abhay builds modern websites, dashboards, business management systems, and custom web applications for startups and businesses.",
  keywords: [
    "Abhay",
    "Abhay Portfolio",
    "Freelance Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Web Developer India",
    "Custom Software Developer",
    "Tuition Management System developer",
    "Inventory Management Suite creator",
    "CRM System developer",
    "Appointment Booking System designer",
    "E-Commerce developer",
    "Business automation specialist India"
  ],
  authors: [{ name: "Abhay", url: siteUrl }],
  creator: "Abhay",
  publisher: "Abhay",
  category: "technology",
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Abhay | Custom Web Development & Business Solutions",
    description: "Abhay builds modern websites, dashboards, business management systems, and custom web applications for startups and businesses.",
    url: siteUrl,
    siteName: "Abhay Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Abhay Portfolio Overview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhay | Custom Web Development & Business Solutions",
    description: "Abhay builds modern websites, dashboards, business management systems, and custom web applications for startups and businesses.",
    images: ["/og-image.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        "name": "Abhay",
        "url": siteUrl,
        "image": `${siteUrl}/og-image.png`,
        "sameAs": [
          "https://github.com/abhay",
          "https://linkedin.com/in/abhay"
        ],
        "knowsAbout": [
          "React.js",
          "Next.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "JavaScript",
          "SaaS Architecture",
          "RESTful APIs",
          "Tailwind CSS",
          "Business Automation",
          "Custom Software Development"
        ]
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        "url": siteUrl,
        "name": "Abhay Freelancer Portfolio",
        "publisher": {
          "@id": `${siteUrl}/#person`
        }
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#service`,
        "name": "Abhay Developer Services",
        "url": siteUrl,
        "image": `${siteUrl}/og-image.png`,
        "telephone": "+919913238496",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Bangalore",
          "addressCountry": "IN"
        },
        "offers": [
          {
            "@type": "Offer",
            "name": "Web Development"
          },
          {
            "@type": "Offer",
            "name": "Business Management Systems"
          },
          {
            "@type": "Offer",
            "name": "Admin Dashboards"
          },
          {
            "@type": "Offer",
            "name": "Custom Software Development"
          }
        ]
      }
    ]
  };

  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className="dark-theme">
        {/* Inject JSON-LD Structured Data Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Background Glowing Blobs for Premium Aesthetic */}
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
        <div className="glow-orb orb-3"></div>
        {children}
      </body>
    </html>
  );
}
