import { LucideIcon } from 'lucide-react';

export type Language = 'PT' | 'EN';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface TestimonialItem {
  id: number;
  name: string;
  text: string;
  role: string;
}

export interface GalleryItem {
  id: number;
  imageUrl: string;
  category: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}