import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      brand: 'MyTale',
      nav: {
        books: 'Books',
        howItWorks: 'How It Works',
        reviews: 'Reviews',
        faq: 'FAQ',
      },
      hero: {
        eyebrow: 'Personalized storybooks in four languages',
        title: 'Envision your child s future filled with joy, confidence, and success.',
        body: 'Create a preview first, upload photos later, and move from imagination to checkout with less friction.',
        primaryCta: 'Create Free Preview',
        secondaryCta: 'Explore Books',
      },
      sections: {
        featured: 'Featured Books',
        difference: 'Why families choose MyTale',
        testimonials: 'What parents say',
        faq: 'Frequently asked questions',
      },
    },
  },
  fr: {
    translation: {
      brand: 'MyTale',
      nav: {
        books: 'Livres',
        howItWorks: 'Comment ca marche',
        reviews: 'Avis',
        faq: 'FAQ',
      },
      hero: {
        eyebrow: 'Livres personnalises en quatre langues',
        title: 'Faites de votre enfant le heros d une histoire creee pour votre famille.',
        body: 'Commencez par un apercu, ajoutez les photos ensuite et avancez vers la commande avec moins de friction.',
        primaryCta: 'Creer un apercu gratuit',
        secondaryCta: 'Voir les livres',
      },
      sections: {
        featured: 'Livres en vedette',
        difference: 'Pourquoi les familles choisissent MyTale',
        testimonials: 'Ce que disent les parents',
        faq: 'Questions frequentes',
      },
    },
  },
  ar: {
    translation: {
      brand: 'MyTale',
      nav: {
        books: 'الكتب',
        howItWorks: 'كيف يعمل',
        reviews: 'المراجعات',
        faq: 'الأسئلة الشائعة',
      },
      hero: {
        eyebrow: 'كتب قصص مخصصة بأربع لغات',
        title: 'اجعل طفلك بطل قصة تبدو وكأنها صممت لعائلتك.',
        body: 'ابدأ بمعاينة مجانية ثم أكمل الصور لاحقا وانتقل إلى الشراء بخطوات أخف.',
        primaryCta: 'أنشئ معاينة مجانية',
        secondaryCta: 'استكشف الكتب',
      },
      sections: {
        featured: 'كتب مميزة',
        difference: 'لماذا تختار العائلات MyTale',
        testimonials: 'ماذا يقول الآباء',
        faq: 'الأسئلة الشائعة',
      },
    },
  },
  fa: {
    translation: {
      brand: 'MyTale',
      nav: {
        books: 'کتاب ها',
        howItWorks: 'نحوه کار',
        reviews: 'نظرها',
        faq: 'پرسش های رایج',
      },
      hero: {
        eyebrow: 'کتاب های شخصی سازی شده در چهار زبان',
        title: 'کودک خود را قهرمان داستانی کنید که برای خانواده شما ساخته شده است.',
        body: 'ابتدا پیش نمایش بسازید، بعدا عکس ها را اضافه کنید و با اصطکاک کمتر تا پرداخت پیش بروید.',
        primaryCta: 'ساخت پیش نمایش رایگان',
        secondaryCta: 'دیدن کتاب ها',
      },
      sections: {
        featured: 'کتاب های منتخب',
        difference: 'چرا خانواده ها MyTale را انتخاب می کنند',
        testimonials: 'نظر والدین',
        faq: 'پرسش های پرتکرار',
      },
    },
  },
};

void i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
