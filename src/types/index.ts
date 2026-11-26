export type PropertyCategory = "All" | "Villas" | "Apartments" | "Commercial" | "Plots";

export interface Property {
  id: string;
  name: string;
  tagline: string;
  category: "Villas" | "Apartments" | "Commercial" | "Plots";
  categoryBadge: string;
  location: string;
  locality: string;
  price: string;
  priceNumeric: number;
  area: string;
  bedrooms?: string;
  bathrooms?: string;
  possession: string;
  image: string;
  featured: boolean;
  description: string;
  amenities: string[];
  specifications: {
    label: string;
    value: string;
  }[];
  floorPlanSummary: string;
  reraNumber: string;
}

export interface ProjectShowcase {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  category: string;
  image: string;
  year: string;
  description: string;
  stats?: {
    label: string;
    value: string;
  };
}

export interface HeroSlide {
  id: number;
  image: string;
  tag: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  accentLocation: string;
}

export interface AccordionStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  project: string;
  location: string;
  avatarInitials: string;
  rating: number;
}

export interface Principle {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: string;
}
