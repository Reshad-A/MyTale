import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { WizardStepper } from '../components/WizardStepper';
import { buildMockPreviewPages } from '../data/wizardMocks';
import { products } from '../data/products';
import { useWizardStore } from '../store/useWizardStore';
import type { Locale } from '../types/content';

type GeneratingPageProps = {
  locale: Locale;
};

export function GeneratingPage({ locale }: GeneratingPageProps) {
  const { productSlug } = useParams();
  const navigate = useNavigate();
  const product = products.find((entry) => entry.slug === productSlug);
  const storyDetails = useWizardStore((state) => state.storyDetails);
  const photos = useWizardStore((state) => state.photos);
  const setPreviewPages = useWizardStore((state) => state.setPreviewPages);

  useEffect(() => {
    if (!product || !productSlug || photos.length === 0) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setPreviewPages(buildMockPreviewPages(product, storyDetails));
      navigate(`/${locale}/create/${productSlug}/preview`);
    }, 1600);

    return () => window.clearTimeout(timeoutId);
  }, [locale, navigate, photos.length, product, productSlug, setPreviewPages, storyDetails]);

  if (!product || !productSlug) {
    return <Navigate replace to={`/${locale}/books`} />;
  }

  if (photos.length === 0) {
    return <Navigate replace to={`/${locale}/create/${productSlug}/photos`} />;
  }

  return (
    <>
      <Helmet>
        <title>Generating Preview | MyTale</title>
      </Helmet>
      <section className="wizard-shell wizard-shell--narrow">
        <WizardStepper currentStep={3} />
        <div className="wizard-card generating-card">
          <span className="eyebrow">Step 3 of 4</span>
          <h1>Generating your mock preview</h1>
          <p>This screen simulates the future preview pipeline: upload checks, character styling, and page composition.</p>
          <div className="progress-stack">
            <div className="progress-bar">
              <span />
            </div>
            <ul className="bullet-list">
              <li>Validating uploaded photos</li>
              <li>Preparing story scenes for {storyDetails.childName || 'your child'}</li>
              <li>Rendering preview pages in {storyDetails.language.toUpperCase()}</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
