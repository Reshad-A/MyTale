import { Helmet } from 'react-helmet-async';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { WizardStepper } from '../components/WizardStepper';
import { products } from '../data/products';
import { useWizardStore } from '../store/useWizardStore';
import type { Locale } from '../types/content';
import type { UploadedPhoto } from '../types/wizard';

type PhotoUploadPageProps = {
  locale: Locale;
};

function mapFilesToPhotos(files: FileList): UploadedPhoto[] {
  return Array.from(files).map((file, index) => ({
    id: `${file.name}-${index}-${Date.now()}`,
    name: file.name,
    previewUrl: URL.createObjectURL(file),
    quality: index % 3 === 0 ? 'great' : index % 3 === 1 ? 'good' : 'retry',
  }));
}

export function PhotoUploadPage({ locale }: PhotoUploadPageProps) {
  const { productSlug } = useParams();
  const navigate = useNavigate();
  const product = products.find((entry) => entry.slug === productSlug);
  const photos = useWizardStore((state) => state.photos);
  const addPhotos = useWizardStore((state) => state.addPhotos);
  const removePhoto = useWizardStore((state) => state.removePhoto);

  if (!product || !productSlug) {
    return <Navigate replace to={`/${locale}/books`} />;
  }

  const copy = product.translations[locale];

  return (
    <>
      <Helmet>
        <title>{copy.title} | Upload Photos | MyTale</title>
      </Helmet>
      <section className="wizard-shell">
        <WizardStepper currentStep={2} />
        <div className="wizard-layout">
          <div className="wizard-card">
            <span className="eyebrow">Step 2 of 4</span>
            <h1>Upload one or more photos</h1>
            <p>For this mock flow, image upload does not go to a backend. It previews locally and assigns sample quality labels.</p>
            <label className="upload-dropzone">
              <input
                accept="image/*"
                multiple
                onChange={(event) => {
                  if (!event.target.files?.length) {
                    return;
                  }

                  addPhotos(mapFilesToPhotos(event.target.files));
                  event.target.value = '';
                }}
                type="file"
              />
              <strong>Tap to select photos</strong>
              <span>One photo is enough to continue. Two or three is recommended.</span>
            </label>
            <div className="photo-tip-grid">
              <article className="tip-card">
                <strong>Good photo</strong>
                <p>Bright face, centered framing, clear expression.</p>
              </article>
              <article className="tip-card">
                <strong>Avoid</strong>
                <p>Heavy shadows, covered face, extreme angle, low resolution.</p>
              </article>
              <article className="tip-card">
                <strong>Privacy</strong>
                <p>Mock only for now. Final backend will add upload retention and deletion policy.</p>
              </article>
            </div>
            <div className="upload-grid">
              {photos.map((photo) => (
                <article className="upload-card" key={photo.id}>
                  <img alt={photo.name} src={photo.previewUrl} />
                  <div className="upload-card__body">
                    <strong>{photo.name}</strong>
                    <span className={`quality-pill quality-pill--${photo.quality}`}>{photo.quality}</span>
                    <button className="text-button" onClick={() => removePhoto(photo.id)} type="button">
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <div className="wizard-actions">
              <Link className="button button--secondary" to={`/${locale}/create/${product.slug}/details`}>
                Back
              </Link>
              <button
                className="button button--primary"
                disabled={photos.length === 0}
                onClick={() => navigate(`/${locale}/create/${product.slug}/generating`)}
                type="button"
              >
                Generate Mock Preview
              </button>
            </div>
          </div>
          <aside className="wizard-card wizard-card--aside">
            <img alt={copy.title} className="wizard-cover" src={product.cover} />
            <h2>{copy.title}</h2>
            <p>Images stay client-side in this mock implementation. The UI is here to prove the flow and layout.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
