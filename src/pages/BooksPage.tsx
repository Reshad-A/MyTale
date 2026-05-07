import { Helmet } from 'react-helmet-async';
import { MultiColorHeadline } from '../components/MultiColorHeadline';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import type { Locale } from '../types/content';

type BooksPageProps = {
  locale: Locale;
};

export function BooksPage({ locale }: BooksPageProps) {
  return (
    <>
      <Helmet>
        <title>MyTale | Books</title>
      </Helmet>
      <section className="page-hero compact">
        <span className="eyebrow">Personalized collection</span>
        <MultiColorHeadline className="page-hero__title" text="Choose a story before you enter any account details." />
        <p>Each book keeps the flow lightweight: child details first, photos later, preview before checkout.</p>
      </section>
      <section className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} locale={locale} product={product} />
        ))}
      </section>
    </>
  );
}
