import { ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "white" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  badgeText: string;
}

export interface PartnerLogo {
  name: string;
  logoUrl?: string;
  svgIcon?: string;
  className?: string;
}



export interface DomainItem {
  id: string;
  title: string;
  iconName: string;
}

export interface CourseSegment {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
}



export interface DeliveryFeature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorTitle: string;
  companyName: string;
  companyLogo?: string;
}
