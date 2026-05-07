import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { faqs, products, reviews } from '../data/products';
import { FaqAccordion } from '../components/FaqAccordion';
import { HeroBookVisual } from '../components/HeroBookVisual';
import { MultiColorHeadline } from '../components/MultiColorHeadline';
import { ProductCard } from '../components/ProductCard';
import { ReviewList } from '../components/ReviewList';
import type { Locale } from '../types/content';

type HomePageProps = {
  locale: Locale;
};

export function HomePage({ locale }: HomePageProps) {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>MyTale | {t('hero.title')}</title>
      </Helmet>
      <section className="hero">
        <div className="hero__copy">
          <span className="eyebrow">{t('hero.eyebrow')}</span>
          <MultiColorHeadline className="hero__title" text={t('hero.title')} />
          <p>{t('hero.body')}</p>
          <div className="hero__actions">
            <Link className="button button--primary" to={`/${locale}/books`}>
              {t('hero.primaryCta')}
            </Link>
            <Link className="button button--secondary" to={`/${locale}/books`}>
              {t('hero.secondaryCta')}
            </Link>
          </div>
          <div className="hero__highlights">
            <div className="hero-highlight">
              <strong>2-minute start</strong>
              <span>Choose a story and begin without creating an account.</span>
            </div>
            <div className="hero-highlight">
              <strong>Preview-first flow</strong>
              <span>Details first, photos second, preview before checkout.</span>
            </div>
            <div className="hero-highlight">
              <strong>Made for families</strong>
              <span>English, French, Arabic, and Farsi supported from the start.</span>
            </div>
          </div>
        </div>
        <div className="hero__visual">
          <HeroBookVisual />
        </div>
      </section>

      <section className="section-stack">
        <div className="section-heading">
          <span>{t('sections.featured')}</span>
          <h2>Story worlds designed for mobile-first discovery</h2>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} locale={locale} product={product} />
          ))}
        </div>
      </section>

      <section className="trust-band">
        <div>
          <strong>Photo privacy</strong>
          <p>Parents need clarity on how uploads are used and deleted.</p>
        </div>
        <div>
          <strong>RTL-ready</strong>
          <p>Arabic and Farsi are treated as first-class experiences, not afterthoughts.</p>
        </div>
        <div>
          <strong>Premium keepsake</strong>
          <p>Printed storybooks, digital add-ons, and low-friction gifting flow.</p>
        </div>
      </section>

      <section className="section-stack">
        <div className="section-heading">
          <span>{t('sections.testimonials')}</span>
          <h2>Trust signals need to work before checkout</h2>
        </div>
        <ReviewList locale={locale} reviews={reviews} />
      </section>

      <section className="section-stack">
        <div className="section-heading">
          <span>{t('sections.faq')}</span>
          <h2>Answers users expect before they upload a photo</h2>
        </div>
        <FaqAccordion items={faqs} locale={locale} />
      </section>
    </>
  );
}
