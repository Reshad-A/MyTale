export type Locale = 'en' | 'fr' | 'ar' | 'fa';

export type Product = {
  id: string;
  slug: string;
  ageRange: string;
  basePrice: number;
  cover: string;
  supportedLanguages: Locale[];
  theme: 'adventure' | 'bedtime' | 'learning';
  translations: Record<Locale, {
    title: string;
    description: string;
    longDescription: string;
    cta: string;
  }>;
};

export type Review = {
  id: string;
  author: string;
  quote: Record<Locale, string>;
};

export type FaqItem = {
  id: string;
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
};
