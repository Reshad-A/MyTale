import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { MultiColorHeadline } from '../components/MultiColorHeadline';
import type { Locale } from '../types/content';

type HowItWorksPageProps = {
  locale: Locale;
};

const steps = [
  {
    title: 'Choose a story',
    body: 'Start with the book theme that best fits your child, from bedtime to future dreams.',
  },
  {
    title: 'Tell us about your child',
    body: 'Enter simple details first so the flow stays light and welcoming.',
  },
  {
    title: 'Upload photos',
    body: 'Add one or more images and review the mock photo guidance before generation.',
  },
  {
    title: 'Preview before checkout',
    body: 'See the personalized pages first, then continue to format selection and purchase.',
  },
];

export function HowItWorksPage({ locale }: HowItWorksPageProps) {
  return (
    <>
      <Helmet>
        <title>How It Works | MyTale</title>
      </Helmet>
      <section className="page-hero compact">
        <span className="eyebrow">How it works</span>
        <MultiColorHeadline className="page-hero__title" text="A simple preview-first flow for busy families." />
        <p>MyTale is designed to reduce friction: pick a book, personalize it quickly, preview it, then decide whether to continue.</p>
      </section>

      <section className="how-grid">
        {steps.map((step, index) => (
          <article className="step-card" key={step.title}>
            <span className="step-card__index">0{index + 1}</span>
            <h2>{step.title}</h2>
            <p>{step.body}</p>
          </article>
        ))}
      </section>

      <section className="section-stack">
        <div className="section-heading">
          <span>What makes it easier</span>
          <h2>Guest-first preview, multilingual support, and a mobile-friendly wizard.</h2>
        </div>
        <div className="detail-grid">
          <article className="info-card">
            <h2>No forced signup</h2>
            <p>Families can start the experience immediately instead of hitting an account wall.</p>
          </article>
          <article className="info-card">
            <h2>RTL ready</h2>
            <p>Arabic and Farsi are part of the design system rather than later add-ons.</p>
          </article>
          <article className="info-card">
            <h2>Preview before payment</h2>
            <p>The book experience becomes tangible before checkout begins.</p>
          </article>
        </div>
      </section>

      <section className="section-stack">
        <Link className="button button--primary" to={`/${locale}/books`}>
          Explore Books
        </Link>
      </section>
    </>
  );
}
