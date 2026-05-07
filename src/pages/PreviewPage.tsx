import { Helmet } from 'react-helmet-async';
import { Link, Navigate, useParams } from 'react-router-dom';
import { WizardStepper } from '../components/WizardStepper';
import { products } from '../data/products';
import { useWizardStore } from '../store/useWizardStore';
import type { Locale } from '../types/content';

type PreviewPageProps = {
  locale: Locale;
};

export function PreviewPage({ locale }: PreviewPageProps) {
  const { productSlug } = useParams();
  const product = products.find((entry) => entry.slug === productSlug);
  const storyDetails = useWizardStore((state) => state.storyDetails);
  const photos = useWizardStore((state) => state.photos);
  const previewPages = useWizardStore((state) => state.previewPages);

  if (!product || !productSlug) {
    return <Navigate replace to={`/${locale}/books`} />;
  }

  if (previewPages.length === 0) {
    return <Navigate replace to={`/${locale}/create/${productSlug}/generating`} />;
  }

  return (
    <>
      <Helmet>
        <title>Preview | MyTale</title>
      </Helmet>
      <section className="wizard-shell">
        <WizardStepper currentStep={4} />
        <div className="wizard-layout">
          <div className="wizard-card">
            <span className="eyebrow">Step 4 of 4</span>
            <h1>Preview before checkout</h1>
            <p>This is still mock data, but the UI now shows the intended preview experience with uploaded photos and generated pages.</p>
            <div className="preview-book">
              {previewPages.map((page, index) => (
                <article className="preview-page" key={page.id} style={{ borderColor: page.accent }}>
                  <span>Page {index + 1}</span>
                  <h2>{page.title}</h2>
                  <p>{page.body}</p>
                </article>
              ))}
            </div>
            <div className="wizard-actions">
              <Link className="button button--secondary" to={`/${locale}/create/${product.slug}/photos`}>
                Edit photos
              </Link>
              <button className="button button--primary" type="button">
                Continue to cart
              </button>
            </div>
          </div>
          <aside className="wizard-card wizard-card--aside">
            <h2>{storyDetails.childName || 'Your child'} in {product.translations[locale].title}</h2>
            <p>Language: {storyDetails.language.toUpperCase()}</p>
            <p>Dedication: {storyDetails.dedication || 'None yet'}</p>
            <div className="upload-grid upload-grid--compact">
              {photos.map((photo) => (
                <article className="upload-card" key={photo.id}>
                  <img alt={photo.name} src={photo.previewUrl} />
                </article>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
