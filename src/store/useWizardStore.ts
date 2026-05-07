import { create } from 'zustand';
import type { PreviewPage, StoryDetails, UploadedPhoto } from '../types/wizard';
import type { Locale } from '../types/content';

type WizardState = {
  selectedProductSlug: string | null;
  storyDetails: StoryDetails;
  photos: UploadedPhoto[];
  previewPages: PreviewPage[];
  setSelectedProductSlug: (productSlug: string) => void;
  setStoryDetails: (details: StoryDetails) => void;
  addPhotos: (photos: UploadedPhoto[]) => void;
  removePhoto: (photoId: string) => void;
  setPreviewPages: (pages: PreviewPage[]) => void;
  resetWizard: (locale: Locale) => void;
};

function createInitialStoryDetails(locale: Locale): StoryDetails {
  return {
    childName: '',
    gender: 'neutral',
    age: '',
    birthMonth: '',
    relationship: '',
    giverName: '',
    language: locale,
    dedication: '',
  };
}

export const useWizardStore = create<WizardState>((set) => ({
  selectedProductSlug: null,
  storyDetails: createInitialStoryDetails('en'),
  photos: [],
  previewPages: [],
  setSelectedProductSlug: (selectedProductSlug) => set({ selectedProductSlug }),
  setStoryDetails: (storyDetails) => set({ storyDetails }),
  addPhotos: (photos) => set((state) => ({ photos: [...state.photos, ...photos] })),
  removePhoto: (photoId) =>
    set((state) => ({
      photos: state.photos.filter((photo) => photo.id !== photoId),
    })),
  setPreviewPages: (previewPages) => set({ previewPages }),
  resetWizard: (locale) =>
    set({
      selectedProductSlug: null,
      storyDetails: createInitialStoryDetails(locale),
      photos: [],
      previewPages: [],
    }),
}));
