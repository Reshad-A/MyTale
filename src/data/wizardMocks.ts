import type { Product, Locale } from '../types/content';
import type { PreviewPage, StoryDetails } from '../types/wizard';

const pageBodies: Record<Locale, string[]> = {
  en: [
    'Your child wakes up inside a story where every page feels familiar and personal.',
    'A kind guide appears and invites them to explore a world shaped by courage and curiosity.',
    'By the end, the story reflects back confidence, warmth, and belonging.',
  ],
  fr: [
    'Votre enfant se reveille dans une histoire qui lui ressemble vraiment.',
    'Un guide bienveillant l invite a explorer un monde rempli de curiosite et de douceur.',
    'A la fin, le livre laisse une impression de confiance et de fierte.',
  ],
  ar: [
    'يستيقظ طفلك داخل قصة تبدو وكأنها كتبت خصيصا له.',
    'يظهر دليل لطيف ويدعوه لاستكشاف عالم من الشجاعة والفضول.',
    'في النهاية تعكس القصة الثقة والدفء والانتماء.',
  ],
  fa: [
    'کودک شما وارد داستانی می شود که انگار برای خودش نوشته شده است.',
    'راهنمایی مهربان او را به دنیایی از کنجکاوی و شجاعت دعوت می کند.',
    'در پایان داستان حس اعتماد به نفس و صمیمیت باقی می ماند.',
  ],
};

export function buildMockPreviewPages(product: Product, details: StoryDetails): PreviewPage[] {
  const productTitle = product.translations[details.language].title;
  const bodies = pageBodies[details.language];

  return bodies.map((body, index) => ({
    id: `${product.slug}-page-${index + 1}`,
    title: `${details.childName || 'Your Child'} in ${productTitle}`,
    body: `${body} ${details.dedication ? `Dedication: ${details.dedication}` : ''}`.trim(),
    accent: index % 2 === 0 ? '#7EC9FF' : '#FFD86B',
  }));
}
