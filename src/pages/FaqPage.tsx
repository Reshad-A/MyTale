import { Helmet } from 'react-helmet-async';
import { MultiColorHeadline } from '../components/MultiColorHeadline';
import { FaqAccordion } from '../components/FaqAccordion';
import { faqs } from '../data/products';
import type { Locale } from '../types/content';

type FaqPageProps = {
  locale: Locale;
};

export function FaqPage({ locale }: FaqPageProps) {
  return (
    <>
      <Helmet>
        <title>FAQ | MyTale</title>
      </Helmet>
      <section className="page-hero compact">
        <span className="eyebrow">FAQ</span>
        <MultiColorHeadline className="page-hero__title" text="Clear answers build trust before the first upload." />
        <p>This page now has its own structure instead of routing back to the homepage content.</p>
      </section>

      <section className="faq-layout">
        <div>
          <FaqAccordion items={faqs} locale={locale} />
        </div>
        <aside className="info-card faq-aside">
          <h2>Support expectations</h2>
          <p>Use this area later for shipping policy, photo deletion details, refund answers, and customer support contact flows.</p>
        </aside>
      </section>
    </>
  );
}
