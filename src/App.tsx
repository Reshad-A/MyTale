import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { BooksPage } from './pages/BooksPage';
import { FaqPage } from './pages/FaqPage';
import { GeneratingPage } from './pages/GeneratingPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { PhotoUploadPage } from './pages/PhotoUploadPage';
import { PreviewPage } from './pages/PreviewPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { StoryDetailsPage } from './pages/StoryDetailsPage';
import { useLocaleStore } from './store/useLocaleStore';
import type { Locale } from './types/content';
import { isRtlLocale, normalizeLocale } from './utils/locale';

const wordmarkLetters = [
  { letter: 'M', className: 'letter--sky' },
  { letter: 'y', className: 'letter--gold' },
  { letter: 'T', className: 'letter--mint' },
  { letter: 'a', className: 'letter--peach' },
  { letter: 'l', className: 'letter--sky' },
  { letter: 'e', className: 'letter--gold' },
];

function LocaleLayout() {
  const params = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { i18n, t } = useTranslation();
  const locale = normalizeLocale(params.locale);
  const currentLocale = useLocaleStore((state) => state.locale);
  const setLocale = useLocaleStore((state) => state.setLocale);

  useEffect(() => {
    setLocale(locale);
    void i18n.changeLanguage(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = isRtlLocale(locale) ? 'rtl' : 'ltr';
  }, [i18n, locale, setLocale]);

  const handleLocaleChange = (nextLocale: Locale) => {
    if (nextLocale === currentLocale) {
      return;
    }

    const nextPath = location.pathname.replace(`/${locale}`, `/${nextLocale}`);
    navigate(nextPath || `/${nextLocale}`);
  };

  return (
    <>
      <Helmet>
        <title>{t('brand')}</title>
      </Helmet>
      <div className="app-shell">
        <header className="site-header">
          <Link className="brand-mark" to={`/${locale}`}>
            <img alt={`${t('brand')} logo`} className="brand-mark__logo" src="/mock/branding/logo.svg" />
            <span aria-label={t('brand')} className="brand-mark__text">
              {wordmarkLetters.map(({ letter, className }, index) => (
                <span className={className} key={`${letter}-${index}`}>
                  {letter}
                </span>
              ))}
            </span>
          </Link>
          <nav className="site-nav">
            <Link className="site-nav__link site-nav__link--books" to={`/${locale}/books`}>
              {t('nav.books')}
            </Link>
            <Link className="site-nav__link site-nav__link--how" to={`/${locale}/how-it-works`}>
              {t('nav.howItWorks')}
            </Link>
            <Link className="site-nav__link site-nav__link--reviews" to={`/${locale}/reviews`}>
              {t('nav.reviews')}
            </Link>
            <Link className="site-nav__link site-nav__link--faq" to={`/${locale}/faq`}>
              {t('nav.faq')}
            </Link>
          </nav>
          <LanguageSwitcher currentLocale={currentLocale} onChange={handleLocaleChange} />
        </header>

        <main className="page-shell">
          <Routes>
            <Route index element={<HomePage locale={locale} />} />
            <Route path="books" element={<BooksPage locale={locale} />} />
            <Route path="books/:productSlug" element={<ProductDetailPage locale={locale} />} />
            <Route path="create/:productSlug/details" element={<StoryDetailsPage locale={locale} />} />
            <Route path="create/:productSlug/photos" element={<PhotoUploadPage locale={locale} />} />
            <Route path="create/:productSlug/generating" element={<GeneratingPage locale={locale} />} />
            <Route path="create/:productSlug/preview" element={<PreviewPage locale={locale} />} />
            <Route path="how-it-works" element={<HowItWorksPage locale={locale} />} />
            <Route path="reviews" element={<ReviewsPage locale={locale} />} />
            <Route path="faq" element={<FaqPage locale={locale} />} />
            <Route path="*" element={<Navigate replace to={`/${locale}`} />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate replace to="/en" />} />
      <Route path=":locale/*" element={<LocaleLayout />} />
      <Route path="*" element={<Navigate replace to="/en" />} />
    </Routes>
  );
}
