import { Link } from 'react-router-dom';
import type { Locale, Product } from '../types/content';

type ProductCardProps = {
  product: Product;
  locale: Locale;
};

export function ProductCard({ product, locale }: ProductCardProps) {
  const copy = product.translations[locale];

  return (
    <article className="product-card">
      <div className="product-card__media">
        <img alt={copy.title} src={product.cover} />
      </div>
      <div className="product-card__body">
        <div className="product-card__meta">
          <span>Ages {product.ageRange}</span>
          <span>From ${product.basePrice.toFixed(2)}</span>
        </div>
        <h3>{copy.title}</h3>
        <p>{copy.description}</p>
        <div className="product-card__languages">
          {product.supportedLanguages.map((language) => (
            <span key={language}>{language.toUpperCase()}</span>
          ))}
        </div>
        <Link className="button button--primary" to={`/${locale}/books/${product.slug}`}>
          {copy.cta}
        </Link>
      </div>
    </article>
  );
}
