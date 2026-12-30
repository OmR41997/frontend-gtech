import type { MegaMenuColumn, NavItem, NavLinkItem, SocialLink } from "@/types/site";

export const SITE_INFO = {
  name: "Gtech It World",
  legalName: "GTECH IT WORLD",
  tagline: "The Perfect Place for the Perfect Service...",
  isoBadge: "An ISO 9001:2015 CERTIFIED COMPANY",
  description:
    "Complete Security & Surveillance Solutions with 15+ years of trust in Bilaspur. Next-Gen CCTV cameras, IP cameras, smart security products, biometrics, and video door phones for homes, offices, and institutions—plus custom software and IT services.",
  logoPath: "/assets/images/logo.png",
  logoFooterPath: "/assets/images/logo-footer.png",
  faviconPath: "/assets/images/favicon.png",
  titleIconPath: "/assets/images/title-icon.png",
  primaryPhone: "+91 9303707049",
  primaryPhoneHref: "tel:+919303707049",
  phones: "+91 9303707049 , +91 9098967860",
  primaryEmail: "info@gtechitworld.com",
  emails: "info@gtechitworld.com, gtechitworld@gmail.com",
  address:
    "Shop no. 215, Landmark Complex, Karbala Road, Old Bus Stand, Bilaspur (CG), 495001",
  shortAddress:
    "Shop no. 215, Landmark Complex, Karbala Road, Old Bus Stand, Bilaspur (CG)",
  website: "www.gtechitworld.com",
  copyright: "Copyright ©2026 GTECH IT WORLD. All Rights Reserved",
  utilitySoftwareHref: "/utility",
  bulkSmsPanelHref: "http://www.gtechbulksms.com/",
} as const;

export const TOP_BAR_LINKS: NavLinkItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Sitemap", href: "/sitemap" },
];

export const BULK_SMS_DEMOS: NavLinkItem[] = [
  { label: "GTECH ALERT", href: "http://alert.gtechbulksms.com/", external: true },
  { label: "GTECH SMS", href: "http://sms.gtechbulksms.com/", external: true },
  { label: "GTECH VOICE", href: "http://voice.gtechbulksms.com/", external: true },
  { label: "GTECH IVR", href: "http://ivr.gtechbulksms.com/", external: true },
];

export const PRODUCT_MEGA_MENU: MegaMenuColumn[] = [
  {
    heading: "Software Products",
    items: [
      { label: "Trading Management Software", href: "/products/speed-plus" },
      { label: "School Management Software", href: "/products/i-genius" },
      { label: "Garment Store Management Software", href: "/products/garment-store" },
      { label: "Hotel-Restaurant Management Software", href: "/products/hotel-restaurant" },
      { label: "Medical Management Software", href: "/products/miracle" },
      { label: "Pathology Management Software", href: "/products/pathology-management" },
      { label: "Tent Management Software", href: "/products/emerald" },
      { label: "Red Apple 10.0", href: "/products/red-apple" },
    ],
  },
  {
    heading: "Business Suites",
    items: [
      { label: "Library Management Software", href: "/products/my-library" },
      { label: "Dairy Management Software", href: "/products/milky" },
      { label: "Laundry Management Software", href: "/products/clean-machine" },
      { label: "Loan Management Software", href: "/products/vision" },
      { label: "Courier Management Software", href: "/products/courier" },
      { label: "Milky Enterprise", href: "/products/milky-enterprise" },
      { label: "Church Management Software", href: "/products/bliss" },
      { label: "Coaching Management Software", href: "/products/focus-plus" },
    ],
  },
  {
    heading: "Hardware Products",
    items: [
      { label: "CCTV", href: "/products/cctv" },
      { label: "Printer", href: "/products/printer" },
      { label: "Desktop", href: "/products/desktop" },
      { label: "IP Camera", href: "/products/ip-camera" },
      { label: "DVR", href: "/products/dvr" },
      { label: "Power Supply", href: "/products/power-supply" },
      { label: "Biometric Machine", href: "/products/biometric-machine" },
      { label: "Video Door Phone", href: "/products/video-door-phone" },
    ],
  },
];

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Software Development", href: "/services/software-development" },
      { label: "Mobile App Development", href: "/services/mobile-development" },
      { label: "Internet Service Provider", href: "/services/internet-service" },
      { label: "Bulk SMS Provider & Reseller", href: "/services/bulk-sms" },
      { label: "Domain & Hosting", href: "/services/domain-hosting" },
      { label: "SEO (Search Engine Optimization)", href: "/services/seo" },
    ],
  },
  {
    label: "Our Products",
    href: "/products",
    megaMenu: PRODUCT_MEGA_MENU,
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Manufacturing", href: "/industries#manufacturing" },
      { label: "Retail", href: "/industries#retail" },
      { label: "Education", href: "/industries#education" },
      { label: "Hospitality", href: "/industries#hospitality" },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Our Clientele", href: "/clients" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_QUICK_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Our Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Our Clientele", href: "/clients" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_SECURITY_LINKS: NavLinkItem[] = [
  { label: "CCTV Cameras", href: "/products/cctv" },
  { label: "IP Cameras", href: "/products/ip-camera" },
  { label: "DVR & Recording Systems", href: "/products/dvr" },
  { label: "Biometric Machine", href: "/products/biometric-machine" },
  { label: "Video Door Phone (VDP)", href: "/products/video-door-phone" },
  { label: "Intercom (Indoor Security)", href: "/products#hardware" },
  { label: "Power Supply & Accessories", href: "/products/power-supply" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/gtechitworld" },
  { id: "twitter", label: "Twitter", href: "https://twitter.com/gtechitworld" },
  { id: "google-plus", label: "Google Plus", href: "mailto:info@gtechitworld.com" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/gtechitworld/", external: true },
  { id: "pinterest", label: "Pinterest", href: "https://in.pinterest.com/gtechitworld" },
];
