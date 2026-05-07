import { useState } from 'react';
import type { FaqItem, Locale } from '../types/content';

type FaqAccordionProps = {
  items: FaqItem[];
  locale: Locale;
};

export function FaqAccordion({ items, locale }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="faq-list">
      {items.map((item) => {
        const open = item.id === openId;

        return (
          <article className={open ? 'faq-item open' : 'faq-item'} key={item.id}>
            <button
              className="faq-item__trigger"
              onClick={() => setOpenId(open ? null : item.id)}
              type="button"
            >
              <span>{item.question[locale]}</span>
              <span>{open ? '-' : '+'}</span>
            </button>
            {open ? <p>{item.answer[locale]}</p> : null}
          </article>
        );
      })}
    </div>
  );
}
