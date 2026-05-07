import type { Locale } from '../types/content';
import { localeLabels, supportedLocales } from '../utils/locale';

type LanguageSwitcherProps = {
  currentLocale: Locale;
  onChange: (locale: Locale) => void;
};

export function LanguageSwitcher({ currentLocale, onChange }: LanguageSwitcherProps) {
  return (
    <div className="language-switcher" aria-label="Language switcher">
      {supportedLocales.map((locale) => {
        const active = locale === currentLocale;

        return (
          <button
            key={locale}
            className={active ? `language-pill language-pill--${locale} active` : `language-pill language-pill--${locale}`}
            onClick={() => onChange(locale)}
            type="button"
          >
            <span className="language-pill__code">{locale.toUpperCase()}</span>
            <span className="language-pill__label">{localeLabels[locale]}</span>
          </button>
        );
      })}
    </div>
  );
}
