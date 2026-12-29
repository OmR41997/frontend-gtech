export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface MegaMenuColumn {
  heading: string;
  items: NavLinkItem[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavLinkItem[];
  megaMenu?: MegaMenuColumn[];
}

export interface HeroSlide {
  id: string;
  image: string;
  imageAlt: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  subtitle: string;
  align: "left" | "center" | "right";
  theme: "light" | "dark";
  cta?: {
    label: string;
    href: string;
  };
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  iconSrc: string;
  iconAlt: string;
}

export type ServiceIconKey =
  | "web"
  | "software"
  | "mobile"
  | "seo"
  | "sms"
  | "hosting";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
  iconKey: ServiceIconKey;
  accent: "blue" | "orange";
}

export interface ServiceDetailSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
  image?: string;
  imageAlt?: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  highlight: string;
  shortDescription: string;
  iconKey: ServiceIconKey;
  sections: ServiceDetailSection[];
}

export interface HardwareVariant {
  name: string;
  image: string;
  specs: string[];
}

export interface ProductDetail {
  slug: string;
  name: string;
  category: "software" | "hardware";
  image: string;
  summary: string;
  features: string[];
  note?: string;
  variants?: HardwareVariant[];
}

export interface SecurityProduct {
  id: string;
  name: string;
  image: string;
  href: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  thumbnail: string;
  fullImage: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface SoftwareProduct {
  id: string;
  title: string;
  image: string;
  href: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  image: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  solutions: string[];
  image: string;
}

export interface UtilityDownload {
  id: string;
  title: string;
  image: string;
  description: string;
  href: string;
}

export interface JobOpening {
  id: string;
  title: string;
  communication: string;
  experience: string;
  qualification: string;
}

export interface SocialLink {
  id: "facebook" | "twitter" | "google-plus" | "instagram" | "pinterest";
  label: string;
  href: string;
  external?: boolean;
}
