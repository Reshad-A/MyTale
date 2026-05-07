import type { FaqItem, Product, Review } from '../types/content';

export const locales = ['en', 'fr', 'ar', 'fa'] as const;

export const products: Product[] = [
  {
    id: 'animal-adventure',
    slug: 'animal-adventure',
    ageRange: '0-5',
    basePrice: 39.99,
    cover: '/mock/covers/animal-adventure.svg',
    supportedLanguages: ['en', 'fr', 'ar', 'fa'],
    theme: 'adventure',
    translations: {
      en: {
        title: 'Animal Adventure',
        description: 'A playful safari story where your child meets friendly animals.',
        longDescription: 'A bright, confidence-building storybook that turns your child into the hero of a joyful animal journey.',
        cta: 'Create Free Preview',
      },
      fr: {
        title: 'Aventure Animale',
        description: 'Une histoire safari joyeuse où votre enfant rencontre des animaux attachants.',
        longDescription: 'Un livre lumineux qui place votre enfant au coeur d une aventure animale pleine de douceur.',
        cta: 'Creer un apercu gratuit',
      },
      ar: {
        title: 'مغامرة الحيوانات',
        description: 'قصة مرحة يصبح فيها طفلك بطل رحلة مع حيوانات لطيفة.',
        longDescription: 'كتاب شخصي مبهج يمنح طفلك دور البطولة في مغامرة مليئة بالدفء والخيال.',
        cta: 'أنشئ معاينة مجانية',
      },
      fa: {
        title: 'ماجرای حیوانات',
        description: 'داستانی شاد که در آن کودک شما با حیوانات دوست داشتنی همراه می شود.',
        longDescription: 'کتابی شخصی و گرم که کودک شما را به قهرمان یک سفر خیال انگیز تبدیل می کند.',
        cta: 'پیش نمایش رایگان بساز',
      },
    },
  },
  {
    id: 'moonlit-bedtime',
    slug: 'moonlit-bedtime',
    ageRange: '1-6',
    basePrice: 42.99,
    cover: '/mock/covers/moonlit-bedtime.svg',
    supportedLanguages: ['en', 'fr', 'ar', 'fa'],
    theme: 'bedtime',
    translations: {
      en: {
        title: 'Moonlit Bedtime',
        description: 'A calming personalized bedtime ritual under a golden moon.',
        longDescription: 'Designed for soothing evenings, this story blends personalized scenes with a gentle nighttime rhythm.',
        cta: 'Start Bedtime Preview',
      },
      fr: {
        title: 'Nuit au Clair de Lune',
        description: 'Une histoire apaisante et personnalisee pour le coucher.',
        longDescription: 'Une experience douce pour le soir, avec un rythme calme et des illustrations chaleureuses.',
        cta: 'Commencer l apercu',
      },
      ar: {
        title: 'ليلة تحت القمر',
        description: 'قصة هادئة ومخصصة لروتين النوم.',
        longDescription: 'تجربة لطيفة للمساء تمزج بين التخصيص والإيقاع الهادئ والرسومات الدافئة.',
        cta: 'ابدأ المعاينة',
      },
      fa: {
        title: 'شب مهتابی',
        description: 'داستانی آرام و شخصی برای لحظه های قبل از خواب.',
        longDescription: 'این داستان با ریتمی آرام و تصویرسازی گرم برای پایان روز طراحی شده است.',
        cta: 'شروع پیش نمایش',
      },
    },
  },
  {
    id: 'future-dreams',
    slug: 'future-dreams',
    ageRange: '3-8',
    basePrice: 44.99,
    cover: '/mock/covers/future-dreams.svg',
    supportedLanguages: ['en', 'fr', 'ar', 'fa'],
    theme: 'learning',
    translations: {
      en: {
        title: 'Future Dreams',
        description: 'A confidence story about what your child can become.',
        longDescription: 'A personalized aspiration book celebrating curiosity, courage, and big imagination.',
        cta: 'Preview This Story',
      },
      fr: {
        title: 'Reves d Avenir',
        description: 'Une histoire sur les possibilites et la confiance en soi.',
        longDescription: 'Un livre personnalise qui celebre la curiosite, le courage et les grands reves.',
        cta: 'Voir l apercu',
      },
      ar: {
        title: 'أحلام المستقبل',
        description: 'قصة عن الثقة والإمكانات التي يمكن أن يصل إليها طفلك.',
        longDescription: 'كتاب شخصي يحتفي بالفضول والشجاعة والخيال الواسع.',
        cta: 'شاهد المعاينة',
      },
      fa: {
        title: 'رویاهای آینده',
        description: 'داستانی الهام بخش درباره توانایی ها و آرزوهای کودک شما.',
        longDescription: 'کتابی شخصی که کنجکاوی، شجاعت و خیال پردازی کودک را جشن می گیرد.',
        cta: 'دیدن پیش نمایش',
      },
    },
  },
];

export const reviews: Review[] = [
  {
    id: 'rev-1',
    author: 'Amina K.',
    quote: {
      en: 'My daughter kept repeating that the book was really hers. That reaction matters.',
      fr: 'Ma fille repetait sans cesse que ce livre etait vraiment le sien.',
      ar: 'ابنتي كانت تكرر أن هذا الكتاب لها حقا. هذا الشعور مهم جدا.',
      fa: 'دخترم مدام می گفت این کتاب واقعا برای خودش است. همین واکنش مهم است.',
    },
  },
  {
    id: 'rev-2',
    author: 'Youssef B.',
    quote: {
      en: 'The Arabic layout felt natural on mobile and the preview flow was simple.',
      fr: 'Le parcours etait simple et l experience mobile tres fluide.',
      ar: 'تجربة العربية على الهاتف كانت طبيعية جدا وخطوات المعاينة كانت سهلة.',
      fa: 'نسخه موبایل روان بود و روند پیش نمایش بدون دردسر انجام شد.',
    },
  },
];

export const faqs: FaqItem[] = [
  {
    id: 'privacy',
    question: {
      en: 'Are my photos private?',
      fr: 'Mes photos sont elles privees ?',
      ar: 'هل صوري خاصة؟',
      fa: 'آیا عکس های من خصوصی هستند؟',
    },
    answer: {
      en: 'Yes. Photos are used only to create the personalized preview and order assets, with deletion controls planned in the account area.',
      fr: 'Oui. Les photos servent uniquement a la creation du livre personnalise et des controles de suppression sont prevus.',
      ar: 'نعم. تستخدم الصور فقط لإنشاء المعاينة والكتاب الشخصي مع أدوات حذف واضحة لاحقا.',
      fa: 'بله. عکس ها فقط برای ساخت پیش نمایش و سفارش شخصی استفاده می شوند و امکان حذف نیز در نظر گرفته شده است.',
    },
  },
  {
    id: 'delivery',
    question: {
      en: 'How long does delivery take?',
      fr: 'Quel est le delai de livraison ?',
      ar: 'كم تستغرق مدة التوصيل؟',
      fa: 'ارسال چقدر زمان می برد؟',
    },
    answer: {
      en: 'For the mock launch we display estimated regional ranges of 6 to 15 days depending on destination.',
      fr: 'Pour cette version, nous affichons des delais regionaux estimes de 6 a 15 jours selon la destination.',
      ar: 'في هذه المرحلة نعرض تقديرا إقليميا للتوصيل من 6 إلى 15 يوما حسب الوجهة.',
      fa: 'در نسخه فعلی بازه تقریبی ارسال بر اساس منطقه بین 6 تا 15 روز نمایش داده می شود.',
    },
  },
];
