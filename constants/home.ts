import type {
  ClientLogo,
  HeroSlide,
  PortfolioItem,
  ProcessStep,
  SecurityProduct,
  ServiceItem,
  SoftwareProduct,
  TestimonialItem,
} from "@/types/site";

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "custom-software",
    image: "/assets/images/hero/hero-software.jpg",
    imageAlt:
      "Software engineers collaborating at dual widescreen monitors in a modern office",
    titlePrefix: "Software Built Around",
    titleHighlight: "Your Business",
    subtitle:
      "Custom software solutions designed to simplify operations and support business growth.",
    align: "left",
    theme: "dark",
    cta: { label: "Explore Software Solutions", href: "/products#software" },
  },
  {
    id: "web-development",
    image: "/assets/images/hero/hero-web.jpg",
    imageAlt:
      "Modern laptop displaying a responsive website layout on an oak desk",
    titlePrefix: "Web Experiences That Work",
    titleHighlight: "for Your Business",
    subtitle:
      "Modern, responsive websites designed for performance, usability, and business growth.",
    align: "left",
    theme: "dark",
    cta: { label: "Explore Web Development", href: "/services/web-development" },
  },
  {
    id: "mobile-development",
    image: "/assets/images/hero/hero-mobile.jpg",
    imageAlt:
      "Smartphone presenting a clean mobile application interface on a dark desk",
    titlePrefix: "Powerful Mobile Apps",
    titleHighlight: "for Modern Businesses",
    subtitle:
      "Intuitive mobile applications designed to connect businesses with their customers.",
    align: "left",
    theme: "dark",
    cta: { label: "Explore Mobile Solutions", href: "/services/mobile-development" },
  },
  {
    id: "security-solutions",
    image: "/assets/images/hero/hero-security.jpg",
    imageAlt:
      "Commercial office corridor equipped with mounted dome and bullet CCTV cameras",
    titlePrefix: "Reliable Security",
    titleHighlight: "for What Matters Most",
    subtitle:
      "Professional surveillance and security solutions for businesses and institutions.",
    align: "left",
    theme: "dark",
    cta: { label: "Explore Security Solutions", href: "/products#hardware" },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "requirement",
    title: "Requirement",
    description:
      "Frequent discussions, raw documents, references, and expert advice help us finalize exact requirements.",
    iconSrc: "/assets/images/file.png",
    iconAlt: "Requirement gathering icon",
  },
  {
    id: "sketches",
    title: "Sketches & Wireframes",
    description:
      "We turn concepts into sketches and wireframes which are then approved by the client for UI designing.",
    iconSrc: "/assets/images/sketches.png",
    iconAlt: "Sketches and wireframes icon",
  },
  {
    id: "designing",
    title: "Designing",
    description:
      "Simple, user-friendly, minimalistic coding, responsive, and super fast are the lines on which we create designs.",
    iconSrc: "/assets/images/designing.png",
    iconAlt: "UI designing icon",
  },
  {
    id: "development",
    title: "Development",
    description:
      "Normalized databases, latest frameworks, and documented development guide the architecture built by our team.",
    iconSrc: "/assets/images/development.png",
    iconAlt: "Software development icon",
  },
];

export const ABOUT_HIGHLIGHT_IMAGE = "/assets/images/about/agency-studio.jpg";

export const SERVICES: ServiceItem[] = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "With the growth of the Internet, websites have become the strongest marketing and informational tool for modern businesses.",
    href: "/services/web-development",
    iconKey: "web",
    accent: "blue",
  },
  {
    id: "software-development",
    title: "Software Development",
    description:
      "Custom software development empowers organizations of every size to streamline operations, billing, and decision-making.",
    href: "/services/software-development",
    iconKey: "software",
    accent: "orange",
  },
  {
    id: "mobile-development",
    title: "Mobile App Development",
    description:
      "Leading brands and ambitious startups choose Gtech It World as their mobile application development partner.",
    href: "/services/mobile-development",
    iconKey: "mobile",
    accent: "blue",
  },
  {
    id: "seo",
    title: "Search Engine Optimization",
    description:
      "Search Engine Optimization is a crucial part of online marketing that drives qualified traffic and lasting visibility.",
    href: "/services/seo",
    iconKey: "seo",
    accent: "orange",
  },
  {
    id: "bulk-sms",
    title: "Bulk SMS Provider",
    description:
      "We are connected with multiple telecom providers to deliver reliable bulk SMS services at affordable pricing.",
    href: "/services/bulk-sms",
    iconKey: "sms",
    accent: "blue",
  },
  {
    id: "domain-hosting",
    title: "Domain Hosting",
    description:
      "Gtech It World excels in providing dependable, cost-effective domain registration and high-uptime web hosting.",
    href: "/services/domain-hosting",
    iconKey: "hosting",
    accent: "orange",
  },
];

export const SECURITY_PRODUCTS: SecurityProduct[] = [
  {
    id: "cctv",
    name: "CCTV Camera",
    image: "/assets/images/team/cctv.jpg",
    href: "/products/cctv",
  },
  {
    id: "ip-camera",
    name: "IP Camera",
    image: "/assets/images/team/ip-camera.jpg",
    href: "/products/ip-camera",
  },
  {
    id: "dvr",
    name: "DVR",
    image: "/assets/images/team/dvr.jpg",
    href: "/products/dvr",
  },
  {
    id: "biometric",
    name: "Biometric Machine",
    image: "/assets/images/team/biometric.jpg",
    href: "/products/biometric-machine",
  },
  {
    id: "power-supply",
    name: "Power Supply",
    image: "/assets/images/team/power-suppply.jpg",
    href: "/products/power-supply",
  },
  {
    id: "video-door-phone",
    name: "Video Door Phone",
    image: "/assets/images/team/video-phone.jpg",
    href: "/products/video-door-phone",
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "appallon",
    title: "Appallon",
    thumbnail: "/assets/images/gallery/appallon.jpg",
    fullImage: "/assets/images/gallery/full/appallon.png",
  },
  {
    id: "fxteam",
    title: "Fxteam",
    thumbnail: "/assets/images/gallery/fxteam.jpg",
    fullImage: "/assets/images/gallery/full/fxteam.png",
  },
  {
    id: "jctezpur",
    title: "Jain Computers",
    thumbnail: "/assets/images/gallery/jctezpur.jpg",
    fullImage: "/assets/images/gallery/full/jctezpur.png",
  },
  {
    id: "narmada",
    title: "Narmada Phosphate",
    thumbnail: "/assets/images/gallery/narmada.jpg",
    fullImage: "/assets/images/gallery/full/narmada-phosphate.png",
  },
  {
    id: "goodluck",
    title: "Goodluck Industries",
    thumbnail: "/assets/images/gallery/goodluck.jpg",
    fullImage: "/assets/images/gallery/full/goodluck.png",
  },
  {
    id: "bpr-college",
    title: "BPR College of Education",
    thumbnail: "/assets/images/gallery/bpr-college.jpg",
    fullImage: "/assets/images/gallery/full/bprcollegeofeducation.png",
  },
  {
    id: "educare",
    title: "Educare Home Tutor",
    thumbnail: "/assets/images/gallery/educare.jpg",
    fullImage: "/assets/images/gallery/full/educare.png",
  },
  {
    id: "gtech-solution",
    title: "Gtech Solutions",
    thumbnail: "/assets/images/gallery/gtech-solution.jpg",
    fullImage: "/assets/images/gallery/full/gtechsolutions.png",
  },
];

export const TESTIMONIALS_BG_IMAGE = "/assets/images/bg/bg4.jpg";

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "client-1",
    author: "Verified Retail Client",
    role: "Business Owner",
    quote:
      "Gtech It World delivered our billing and website platform on schedule with responsive support that keeps our daily operations running smoothly.",
    avatar: "/assets/images/testimonials/1.jpg",
  },
  {
    id: "client-2",
    author: "Education Sector Partner",
    role: "Institute Administrator",
    quote:
      "Their school management software simplified attendance, fee records, and parent alerts while remaining intuitive for our entire staff.",
    avatar: "/assets/images/testimonials/2.jpg",
  },
  {
    id: "client-3",
    author: "Enterprise Security Client",
    role: "Operations Engineer",
    quote:
      "From CCTV and biometric installation to reliable technical follow-up, the Gtech It World team consistently delivers dependable quality.",
    avatar: "/assets/images/testimonials/3.jpg",
  },
];

export const SOFTWARE_PRODUCTS: SoftwareProduct[] = [
  {
    id: "trading",
    title: "Trading Management Software",
    image: "/assets/images/blog/Speed Plus Splash.jpg",
    href: "/products/speed-plus",
  },
  {
    id: "school",
    title: "School Management Software",
    image: "/assets/images/blog/bed.jpg",
    href: "/products/i-genius",
  },
  {
    id: "garment",
    title: "Garment Management Software",
    image: "/assets/images/blog/Penny-Splash.jpg",
    href: "/products/garment-store",
  },
  {
    id: "hotel",
    title: "Hotel Management Software",
    image: "/assets/images/blog/5-Star-Splash.jpg",
    href: "/products/hotel-restaurant",
  },
  {
    id: "medical",
    title: "Medical Management Software",
    image: "/assets/images/blog/Miracle-Background.jpg",
    href: "/products/miracle",
  },
  {
    id: "pathology",
    title: "Pathology Management Software",
    image: "/assets/images/blog/Elab-Background.jpg",
    href: "/products/pathology-management",
  },
];

export const CLIENT_LOGOS: ClientLogo[] = Array.from({ length: 10 }, (_, idx) => {
  const num = idx + 1;
  return {
    id: `client-${num}`,
    name: `Gtech It World Partner ${num}`,
    image: `/assets/images/clients/client${num}.jpg`,
  };
});
