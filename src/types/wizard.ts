import type { Locale } from './content';

export type StoryDetails = {
  childName: string;
  gender: 'male' | 'female' | 'neutral';
  age: string;
  birthMonth: string;
  relationship: string;
  giverName: string;
  language: Locale;
  dedication: string;
};

export type UploadedPhoto = {
  id: string;
  name: string;
  previewUrl: string;
  quality: 'great' | 'good' | 'retry';
};

export type PreviewPage = {
  id: string;
  title: string;
  body: string;
  accent: string;
};
