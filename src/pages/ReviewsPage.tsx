import { Helmet } from 'react-helmet-async';
import { MultiColorHeadline } from '../components/MultiColorHeadline';
import { ReviewList } from '../components/ReviewList';
import { reviews } from '../data/products';
import type { Locale } from '../types/content';

type ReviewsPageProps = {
  locale: Locale;
};

export function ReviewsPage({ locale }: ReviewsPageProps) {
  return (
    <>
      <Helmet>
        <title>Reviews | MyTale</title>
      </Helmet>
      <section className="page-hero compact">
        <span className="eyebrow">Reviews</span>
        <MultiColorHeadline className="page-hero__title" text="Families should feel the magic before they buy." />
        <p>These review blocks are still mock content, but the page now stands on its own instead of reusing the homepage.</p>
      </section>

      <section className="stats-strip">
        <article className="stats-card">
          <strong>Preview-first</strong>
          <span>Parents see value early in the flow.</span>
        </article>
        <article className="stats-card">
          <strong>Multilingual</strong>
          <span>English, French, Arabic, and Farsi.</span>
        </article>
        <article className="stats-card">
          <strong>Gift-ready</strong>
          <span>Designed around joyful keepsakes.</span>
        </article>
      </section>

      <section className="section-stack">
        <ReviewList locale={locale} reviews={reviews} />
      </section>
    </>
  );
}
