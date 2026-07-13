export type Language = 'th' | 'en';

export type ServiceId = 'event-staffing' | 'retail-support' | 'roadshows' | 'on-site-management';

export interface ServiceItem {
  id: ServiceId;
  icon: string; // Material symbol or Lucide icon name
  title: string;
  description: string;
  bullets: string[];
  longDescription: string;
  subServices: {
    title: string;
    description: string;
  }[];
  accentColor: string; // Tailwinds background/text colors
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface QuotationRequest {
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  selectedServices: ServiceId[];
  eventDate: string;
  durationDays: string;
  estimatedBudget: string;
  additionalDetails: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}
