import type { IndustryItem, JobOpening, UtilityDownload } from "@/types/site";

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "manufacturing",
    name: "Manufacturing",
    summary:
      "Inventory control, lot/rack tracking, supplier billing, CCTV plant surveillance, and biometric shift attendance for industrial operations.",
    solutions: [
      "Custom ERP & Stock Management",
      "Courier / Warehouse Lot Tracking",
      "Biometric Attendance & CCTV Monitoring",
    ],
    image: "/assets/images/gallery/narmada.jpg",
  },
  {
    id: "retail",
    name: "Retail",
    summary:
      "Fast barcode-based POS billing, customized invoices, GST/tax reporting, and automated promotional SMS for showrooms and stores.",
    solutions: [
      "Trading & Garment Store Software",
      "Medical & Pharmacy Management",
      "Bulk SMS Customer Promotions",
    ],
    image: "/assets/images/products/garment-store.jpg",
  },
  {
    id: "education",
    name: "Education",
    summary:
      "Admissions, fee structures, transport charges, library circulation, attendance tracking, and parent alert SMS for schools and coaching centers.",
    solutions: [
      "School Management Software (i-Genius)",
      "Coaching Management Software (Focus Plus)",
      "Library Management & Parent SMS Alerts",
    ],
    image: "/assets/images/products/school-management.jpg",
  },
  {
    id: "hospitality",
    name: "Hospitality",
    summary:
      "Reservation management, quick check-ins, restaurant billing, rental asset tracking, and professional guest websites.",
    solutions: [
      "Hotel-Restaurant Management Software",
      "Tent & Catering ERP (Emerald)",
      "Responsive Websites & Online Visibility",
    ],
    image: "/assets/images/products/hotel-software.jpg",
  },
];

export const UTILITY_DOWNLOADS: UtilityDownload[] = [
  {
    id: "dll",
    title: "Support DLL File",
    image: "/assets/images/11.jpg",
    description:
      "Essential runtime DLL package required for desktop Gtech management software installations.",
    href: "/contact",
  },
  {
    id: "anydesk",
    title: "Download AnyDesk",
    image: "/assets/images/12.jpg",
    description:
      "Fast remote desktop utility used by our support team to assist you directly on your PC.",
    href: "/contact",
  },
  {
    id: "teamviewer",
    title: "Download TeamViewer",
    image: "/assets/images/13.jpg",
    description:
      "Secure remote support software for troubleshooting, updates, and live demonstrations.",
    href: "/contact",
  },
  {
    id: "crystal-report",
    title: "Crystal Report",
    image: "/assets/images/14.jpg",
    description:
      "Reporting runtime required to preview and print invoices, ledgers, and custom reports.",
    href: "/contact",
  },
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "web-developer",
    title: "Web Developer",
    communication: "Good communication skills (English / Hindi)",
    experience: "Fresher / 0–3 Years",
    qualification: "Any Graduation",
  },
  {
    id: "software-developer",
    title: "Software Developer",
    communication: "Good communication skills (English / Hindi)",
    experience: "Fresher / 0–3 Years",
    qualification: "Any Graduation",
  },
  {
    id: "dotnet-developer",
    title: ".NET Developer",
    communication: "Good communication skills (English / Hindi)",
    experience: "Fresher / 0–3 Years",
    qualification: "Any Graduation",
  },
  {
    id: "web-designer",
    title: "Web Designer",
    communication: "Good communication skills (English / Hindi)",
    experience: "Fresher / 0–3 Years",
    qualification: "Any Graduation",
  },
  {
    id: "sales-marketing",
    title: "Sales & Marketing",
    communication: "Good communication skills (English / Hindi)",
    experience: "Fresher / 0–3 Years",
    qualification: "Any Graduation",
  },
  {
    id: "bdm",
    title: "Business Development Manager",
    communication: "Good communication skills (English / Hindi)",
    experience: "Fresher / 0–3 Years",
    qualification: "Any Graduation",
  },
];

export const CONTACT_MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3697.3!2d82.1595925!3d22.0764732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a280b179a7aaaab%3A0xc4286f60b8bd4990!2sGtech%20IT%20World%2C%20Bharti%20Nagar%2C%20Telipara%2C%20Chhattisgarh%20495001!5e0!3m2!1sen!2sin!4v1798269030940!5m2!1sen!2sin";

export const CONTACT_MAP_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Gtech+IT+World%2C+Bharti+Nagar%2C+Telipara%2C+Chhattisgarh+495001";
