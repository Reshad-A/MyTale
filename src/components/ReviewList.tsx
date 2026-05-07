import type { Locale, Review } from '../types/content';

type ReviewListProps = {
  reviews: Review[];
  locale: Locale;
};

export function ReviewList({ reviews, locale }: ReviewListProps) {
  return (
    <div className="review-grid">
      {reviews.map((review) => (
        <article className="review-card" key={review.id}>
          <p>"{review.quote[locale]}"</p>
          <strong>{review.author}</strong>
        </article>
      ))}
    </div>
  );
}
