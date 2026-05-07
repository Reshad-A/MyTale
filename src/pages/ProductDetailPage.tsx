import { Helmet } from 'react-helmet-async';
import { MultiColorHeadline } from '../components/MultiColorHeadline';
import { Link, Navigate, useParams } from 'react-router-dom';
import { faqs, products } from '../data/products';
import { FaqAccordion } from '../components/FaqAccordion';
import type { Locale } from '../types/content';

type ProductDetailPageProps = {
  locale: Locale;
};

export function ProductDetailPage({ locale }: ProductDetailPageProps) {
  const { productSlug } = useParams();
  const product = products.find((entry) => entry.slug === productSlug);

  if (!product) {
    return <Navigate replace to={`/${locale}/books`} />;
  }

  const copy = product.translations[locale];

  return (
    <>
      <Helmet>
        <title>{copy.title} | MyTale</title>
      </Helmet>
      <section className="detail-hero">
        <div className="detail-hero__media">
          <img alt={copy.title} src={product.cover} />
        </div>
        <div className="detail-hero__copy">
          <span className="eyebrow">Ages {product.ageRange}</span>
          <MultiColorHeadline className="detail-hero__title" text={copy.title} />
          <p>{copy.longDescription}</p>
          <div className="detail-pills">
            {product.supportedLanguages.map((language) => (
              <span key={language}>{language.toUpperCase()}</span>
            ))}
          </div>
          <div className="detail-actions">
            <Link className="button button--primary" to={`/${locale}/create/${product.slug}/details`}>
              {copy.cta}
            </Link>
            <span className="price-tag">From ${product.basePrice.toFixed(2)}</span>
          </div>
        </div>
      </section>
      <section className="detail-grid">
        <article className="info-card">
          <h2>Why this page matters</h2>
          <p>Localized SEO pages need meaningful copy, strong CTAs, and enough trust details to move visitors into the funnel.</p>
        </article>
        <article className="info-card">
          <h2>What comes next</h2>
          <p>The next implementation step is the preview wizard: child details, upload UX, generation state, and preview pages.</p>
        </article>
      </section>
      <section className="section-stack">
        <div className="section-heading">
          <span>FAQ</span>
          <h2>Important operational questions</h2>
        </div>
        <FaqAccordion items={faqs} locale={locale} />
      </section>
    </>
  );
}
