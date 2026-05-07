# My Tale — Final Frontend Implementation Plan

## 1. Goal

Build a polished, highly mobile-responsive, multilingual Vite + React frontend for My Tale using mock APIs first, while preserving the low-friction preview-first funnel seen on Imagitime and improving it for Arabic, Farsi, French, and English users.

This plan assumes:

- Frontend is built now with mock data.
- Backend will later expose REST APIs.
- Stripe is mocked initially and integrated later.
- Authentication exists, but is optional until save, checkout, or order management.

## 2. What Must Be Preserved From Imagitime

The public review of Imagitime confirms these high-value UX patterns and business cues should be captured:

- Primary CTA is preview-first, not account-first.
- Users pick a book before entering detailed information.
- Product cards highlight age ranges and offer a direct Create Preview CTA.
- The first form is lightweight and does not require login.
- The initial step includes child name, gender, age, birth month, relationship to child, and language selection.
- Trust is reinforced throughout the funnel with photo privacy, satisfaction guarantee, and product quality messaging.
- Testimonials and social proof are prominent conversion assets.
- FAQ content covers pricing, delivery times, privacy, cancellation, refunds, and support.
- Regional shipping and pricing matter.
- There is an order tracking entry point.
- Login exists, but it is not the main path into the funnel.

## 3. My Tale Product Direction

My Tale should not be a literal clone. It should improve the funnel in ways that align with your differentiator.

Positioning:

- Personalized storybooks with strong multilingual support.
- Arabic and Farsi support are first-class, including RTL layout.
- Friction is reduced by deferring account creation until it creates value.
- Preview quality and clarity should feel trustworthy before payment.

Key product decisions:

- Keep guest preview creation.
- Offer account creation and Google sign-in later in the flow.
- Support guest checkout plus optional account conversion after payment.
- Use language-prefixed routes and localized content for SEO.
- Design mobile-first because the funnel is likely to be used heavily on phones.

## 4. Final Recommended Funnel

### Public marketing flow

1. Home page
2. Books collection page
3. Localized product detail page
4. Start creation flow

### Funnel flow

1. Select product
2. Enter child and story details
3. Upload one or more photos
4. Validate photos and show guidance
5. Generate preview
6. Preview book pages
7. Select format and add-ons
8. Continue as guest, sign in, or create account
9. Shipping and checkout
10. Stripe payment
11. Success and order tracking entry

### My Tale improvements over Imagitime

1. Add a clearer stepper with Step 1 of 5 style progress.
2. Explicitly support Arabic and Farsi RTL in the product experience.
3. Show stronger mobile upload guidance with face framing examples.
4. Allow save-for-later by email before checkout.
5. Add guest checkout and optional Google sign-in only when needed.
6. Add clearer pricing and delivery information near preview and checkout.

## 5. UX Structure By Screen

### 5.1 Home

Purpose:

- Explain the product quickly.
- Drive users to Create Free Preview.
- Build trust.

Sections:

- Hero with multilingual value proposition.
- Featured books carousel.
- How it works in 3 steps.
- Why My Tale is different: Arabic, Farsi, French, English.
- Preview demo section.
- Trust strip: photo privacy, premium print, satisfaction promise.
- Testimonials.
- FAQ teaser.
- Footer with support, policies, and order tracking.

### 5.2 Books Collection

Purpose:

- Present all story products with clear age ranges and themes.

Each card should include:

- Cover image
- Story title
- Short description
- Age range
- Supported languages
- Starting price
- Create Preview CTA

### 5.3 Product Detail

Purpose:

- Rank in search.
- Explain story concept.
- Convert into the funnel.

Sections:

- Hero with cover, title, age range, and CTA.
- Story summary.
- Sample pages.
- Supported languages.
- Print formats.
- Delivery expectations.
- FAQs.
- Reviews.
- Related books.

### 5.4 Create Flow Step 1: Story Details

Fields:

- Product
- Child first name
- Gender or character style selection if relevant
- Current age
- Birth month
- Relationship to child
- Giver name
- Story language
- Dedication message optional

Notes:

- Keep this lightweight.
- No account wall.
- On mobile, use large tap targets and stacked fields.

### 5.5 Create Flow Step 2: Photo Upload

Features:

- Upload one or more photos.
- Show image thumbnails.
- Remove and re-upload.
- Show photo tips before upload.
- Mock quality validation: face visible, lighting good, centered photo.
- Show privacy reassurance near the uploader.

Recommended UX:

- One photo is enough to continue.
- Recommend 2 to 3 photos for better output.
- Show example good photo and bad photo cards.

### 5.6 Create Flow Step 3: Generating Preview

Features:

- Animated loading state.
- Progress messages.
- Mock delayed response to simulate generation.
- Soft reassurance copy about privacy and processing.

### 5.7 Create Flow Step 4: Preview

Features:

- Flipbook or swipeable page viewer.
- Page thumbnails.
- Watermark in preview mode.
- Story text localized to selected language.
- Clear CTA to continue.

Optional enhancements:

- Regenerate one page later when backend exists.
- Edit dedication before checkout.

### 5.8 Format And Cart

Features:

- Paperback and hardcover options.
- Optional digital PDF add-on.
- Quantity selector.
- Shipping estimate hint.
- Cart summary.

### 5.9 Save Or Continue

Choices:

- Guest checkout
- Continue with Google
- Create account with email and password
- Sign in if returning user

Rationale:

- Do not block preview.
- Ask for identity only when it supports save, reorder, tracking, or payment.

### 5.10 Checkout

Features:

- Contact info
- Shipping address
- Shipping method
- Promo code field
- Stripe CTA
- Order summary

### 5.11 Success And Tracking

Features:

- Confirmation summary
- Order number
- Estimated delivery range
- CTA to track order
- CTA to create another book
- CTA to activate account if guest user checked out

## 6. Design System And Visual Direction

Use the existing palette and extend it into a clean storybook-style system.

### Core colors

- Primary Sky: #7EC9FF
- Deep Blue: #1F4068
- Accent Gold: #FFD86B
- Soft Background: #F7FBFF
- Card White: #FFFFFF
- Body Text: #22324A
- Success Green: #3BAA6C
- Warning Peach: #F7B38A

### Visual style

- Rounded cards and buttons.
- Large, friendly display typography.
- Soft gradients and illustrated background shapes.
- Gentle shadows, not heavy elevation.
- Storybook feel rather than generic SaaS styling.

### Typography recommendation

- English and French display: Baloo 2 or Fredoka.
- English and French body: Nunito Sans.
- Arabic body and headings: Noto Sans Arabic.
- Farsi body and headings: Vazirmatn.

### Accessibility and language concerns

- Full RTL support for Arabic and Farsi.
- Locale-specific font loading.
- Minimum touch target size of 44px.
- Color contrast checked across all CTA states.

## 7. Technical Stack

### Frontend

- Vite
- React
- TypeScript
- react-router-dom
- @tanstack/react-query
- zustand
- react-hook-form
- zod
- i18next
- react-i18next
- react-helmet-async
- framer-motion
- msw for mock REST APIs

### Why MSW for mock APIs

MSW lets the frontend behave like it already talks to a real backend. That means:

- Real request and response contracts now.
- Easy swap to live REST APIs later.
- Loading, error, retry, and edge-state handling can be built correctly.

## 8. SEO Approach For A Vite React Build

Because you want Vite, the SEO plan should split the site into indexable marketing pages and non-indexable funnel pages.

### Indexable pages

- Home
- Collection pages
- Product pages
- How it works
- Pricing
- FAQ
- Reviews
- Gift landing pages

### Non-indexable pages

- Create flow
- Cart
- Checkout
- Success
- Auth callback routes
- Personalized preview routes that contain private user content

### Required SEO implementation

- Language-prefixed routes: /en, /fr, /ar, /fa
- Canonical tags
- hreflang tags
- Open Graph metadata
- Twitter card metadata
- Product schema on book pages
- FAQ schema on FAQ-heavy pages
- Sitemap generation
- robots rules

### Recommended Vite SEO tactic

- Use pre-rendering or SSG for public marketing pages.
- Keep the app funnel client-rendered.

If later SEO becomes more aggressive, migrate public pages to SSR or Next.js. For now, Vite is acceptable if public pages are pre-rendered.

## 9. Route Map

Use locale-prefixed routes.

### Public routes

- /:locale
- /:locale/books
- /:locale/books/:productSlug
- /:locale/how-it-works
- /:locale/pricing
- /:locale/reviews
- /:locale/faq
- /:locale/gifts/:giftSlug
- /:locale/order-tracking

### Funnel routes

- /:locale/create/:productSlug
- /:locale/create/:productSlug/details
- /:locale/create/:productSlug/photos
- /:locale/create/:productSlug/generating
- /:locale/create/:productSlug/preview
- /:locale/cart
- /:locale/checkout
- /:locale/order/success/:orderId

### Auth and account routes

- /:locale/sign-in
- /:locale/sign-up
- /:locale/auth/google/callback
- /:locale/account/orders
- /:locale/account/projects

## 10. State Model

Use a persisted wizard store with Zustand.

### Wizard store shape

```ts
type WizardStore = {
  locale: 'en' | 'fr' | 'ar' | 'fa';
  selectedProduct: ProductSummary | null;
  storyDetails: {
    childName: string;
    gender?: 'male' | 'female' | 'neutral';
    age?: number;
    birthMonth?: string;
    relationship?: string;
    giverName?: string;
    dedication?: string;
    language: 'en' | 'fr' | 'ar' | 'fa';
  };
  photos: UploadedPhoto[];
  preview: PreviewProject | null;
  cart: CartState | null;
  checkout: CheckoutState | null;
};
```

Persist:

- locale
- selected product
- story details
- photos metadata only
- preview id
- cart state

Do not persist raw file blobs in localStorage.

## 11. Mock API Strategy

### Mock implementation pattern

- Define REST contracts now.
- Implement them with MSW handlers.
- Store fixtures in dedicated mock data files.
- Simulate success, loading, validation warnings, and errors.

### Proposed frontend structure

```text
src/
  app/
  routes/
  pages/
  components/
  features/
    catalog/
    wizard/
    upload/
    preview/
    cart/
    checkout/
    auth/
    account/
  services/
    api/
    mappers/
  mocks/
    handlers/
    fixtures/
  store/
  i18n/
  seo/
  styles/
  utils/
```

## 12. REST Endpoints To Design Against Now

These are the mock-first contracts the frontend should use from day one.

### 12.1 Session

`POST /api/v1/guest/session`

Request:

```json
{}
```

Response:

```json
{
  "sessionId": "guest_sess_123",
  "guestToken": "guest_token_123",
  "expiresAt": "2026-05-01T12:00:00Z"
}
```

### 12.2 Catalog

`GET /api/v1/products`

Response:

```json
[
  {
    "id": "book_animal_adventure",
    "slug": "animal-adventure",
    "title": "Animal Adventure",
    "description": "A playful personalized storybook.",
    "ageRange": "0-5",
    "supportedLanguages": ["en", "fr", "ar", "fa"],
    "basePrice": 39.99,
    "currency": "USD",
    "thumbnailUrl": "/mock/products/animal-adventure-cover.webp"
  }
]
```

`GET /api/v1/products/:slug`

Response should include:

- long description
- sample pages
- faq items
- localized SEO metadata
- pricing by region
- print format options

### 12.3 Preview Project

`POST /api/v1/previews`

Request:

```json
{
  "productId": "book_animal_adventure",
  "locale": "en",
  "childName": "Ali",
  "gender": "male",
  "age": 3,
  "birthMonth": "January",
  "relationship": "parent",
  "giverName": "Sara",
  "dedication": "You are brave and kind"
}
```

Response:

```json
{
  "previewId": "prev_123",
  "status": "draft"
}
```

`PATCH /api/v1/previews/:previewId`

Use for updating story details, dedication, and format selection.

### 12.4 Media Upload

`POST /api/v1/media/upload-url`

Request:

```json
{
  "fileName": "child-photo-1.jpg",
  "mimeType": "image/jpeg",
  "photoType": "portrait"
}
```

Response:

```json
{
  "uploadUrl": "https://mock-storage/upload/123",
  "fileUrl": "https://mock-storage/files/123.jpg",
  "expiresIn": 900
}
```

`POST /api/v1/photos/validate`

Request:

```json
{
  "fileUrl": "https://mock-storage/files/123.jpg"
}
```

Response:

```json
{
  "valid": true,
  "faceDetected": true,
  "lightingScore": 91,
  "qualityScore": 88,
  "warnings": []
}
```

APITODO:

- face detection
- pose validation
- crop normalization
- background cleanup

### 12.5 Generate Preview

`POST /api/v1/previews/:previewId/generate`

Request:

```json
{
  "photoIds": ["photo_1", "photo_2"],
  "renderMode": "fast-preview"
}
```

Response:

```json
{
  "jobId": "job_123",
  "status": "queued"
}
```

`GET /api/v1/jobs/:jobId`

Response:

```json
{
  "status": "processing",
  "progress": 60,
  "previewReady": false,
  "previewId": "prev_123"
}
```

`GET /api/v1/previews/:previewId/pages`

Response:

```json
{
  "pages": [
    {
      "pageNumber": 1,
      "imageUrl": "/mock/previews/animal-adventure/page-1.webp",
      "text": "Once upon a time, Ali went on an amazing adventure.",
      "editable": false
    }
  ]
}
```

### 12.6 Cart

`POST /api/v1/cart`

Request:

```json
{
  "previewId": "prev_123",
  "format": "hardcover",
  "quantity": 1,
  "addons": ["digital-pdf"]
}
```

Response:

```json
{
  "cartId": "cart_123",
  "subtotal": 54.99,
  "currency": "USD",
  "items": []
}
```

### 12.7 Auth

`POST /api/v1/auth/register`

`POST /api/v1/auth/login`

`POST /api/v1/auth/google/callback`

`POST /api/v1/auth/magic-link`

Use later in the funnel for account conversion and save-for-later.

### 12.8 Checkout

`POST /api/v1/checkout/shipping-rate`

Request:

```json
{
  "country": "CA",
  "postalCode": "M5V",
  "cartId": "cart_123"
}
```

`POST /api/v1/checkout/session`

Request:

```json
{
  "cartId": "cart_123",
  "customer": {
    "email": "sara@example.com",
    "name": "Sara Ahmed"
  },
  "shippingAddress": {
    "country": "CA",
    "city": "Toronto",
    "line1": "123 Main St",
    "postalCode": "M5V 1A1"
  }
}
```

Response:

```json
{
  "checkoutSessionId": "cs_test_123",
  "stripeUrl": "https://checkout.stripe.com/mock-session"
}
```

APITODO:

- taxes
- discount rules
- regional pricing
- shipping rules

### 12.9 Orders

`GET /api/v1/orders/:orderId`

`GET /api/v1/orders/:orderId/tracking`

`POST /api/v1/orders/:orderId/reorder`

## 13. Mock Data Fixtures Needed

Create fixture groups for:

- products
- product details
- reviews
- faq items
- sample book pages
- upload validation results
- generation progress states
- cart summaries
- checkout responses
- order confirmation and tracking

Include localized fixture content for:

- English
- French
- Arabic
- Farsi

## 14. Mobile-First Requirements

This project should be designed for narrow screens first.

### Required mobile behaviors

- Sticky bottom CTA on key funnel steps.
- One-column wizard layout.
- Compress large book previews into swipe cards or horizontal thumbnail rails.
- Make image upload thumb-friendly.
- Keep step indicator visible without taking too much height.
- Use collapsible accordions for long FAQ sections.
- Keep cart summary sticky or expandable during checkout.

### Breakpoint guidance

- Mobile: 320 to 767
- Tablet: 768 to 1023
- Desktop: 1024+

## 15. Localization Requirements

### Supported languages at launch

- English
- French
- Arabic
- Farsi

### Must-have localization features

- Route-level locale handling
- Translated UI copy
- Localized book descriptions
- Currency display by region
- RTL layout for Arabic and Farsi
- Locale-aware metadata and SEO tags

### Content strategy

- Product and marketing pages should have translated copy.
- Funnel UI must be fully localized.
- Preview story text should render from locale-specific mock templates.

## 16. Analytics And Trust Events

Track these events even in mock mode so the analytics contract is ready.

- page_viewed
- product_selected
- story_details_completed
- photo_uploaded
- photo_validation_failed
- preview_generation_started
- preview_generation_completed
- preview_viewed
- add_to_cart_clicked
- checkout_started
- checkout_completed
- account_created_after_checkout
- save_for_later_submitted

Trust content to include in UI:

- photo privacy policy summary
- satisfaction promise
- support response expectations
- estimated delivery times
- refund and cancellation policy links

## 17. Component Inventory

Core shared components:

- LanguageSwitcher
- LocaleAwareLink
- SectionHeader
- BookCard
- ReviewCarousel
- TrustBadgeStrip
- FAQAccordion
- StickyMobileCTA
- EmptyState

Wizard-specific components:

- StoryWizardStepper
- StoryDetailsForm
- PhotoUploader
- PhotoTipCard
- PhotoQualityBadge
- PreviewGenerationPanel
- PreviewFlipbook
- PreviewThumbnailRail
- FormatSelector
- CartSummaryCard
- CheckoutForm
- GuestOrAccountChoice

## 18. Suggested Implementation Order

### Phase 1: Foundation

1. Set up Vite, React, TypeScript, routing, i18n, query, state, and MSW.
2. Define theme tokens and responsive layout primitives.
3. Build locale-prefixed routing and RTL switching.

### Phase 2: Public Pages

1. Home page
2. Books collection page
3. Product detail page
4. FAQ and support pages

### Phase 3: Creation Funnel

1. Story details step
2. Photo upload step
3. Generating step
4. Preview step
5. Format and cart step

### Phase 4: Checkout

1. Guest or account choice
2. Checkout form
3. Mock Stripe redirect
4. Success page
5. Tracking page

### Phase 5: SEO And Polish

1. Metadata and schema
2. Sitemap and hreflang
3. Review sections and trust copy
4. Mobile polish and performance cleanup

## 19. MVP Scope Recommendation

Launch the frontend MVP with:

- 3 story products
- 4 supported languages in UI
- 1 fast-preview generation mode
- guest preview and guest checkout
- Google sign-in and email sign-up in mocked form
- hardcover and paperback options
- localized product pages

Do not expand the product catalog too early. A narrower, polished funnel is more valuable than many incomplete books.

## 20. Implementation Risks And Decisions

### Decision already made

- Vite stays for this phase.

### Risks to manage

- SEO in a pure SPA is limited, so public pages should be pre-rendered.
- RTL support must be treated as core, not layered in later.
- Preview generation UX must feel real even when mocked.
- Image upload UX will strongly affect conversion.

### Backend assumptions to confirm later

- pricing by region
- supported payment countries
- image retention policy
- order tracking provider
- print fulfillment partner

## 21. Final Recommendation

Build My Tale as a preview-first, multilingual, mobile-first storefront with a mock-backed funnel that behaves like the real product from day one.

The right immediate target is not full backend completion. It is a credible, beautiful frontend that proves:

- the multilingual UX works
- the funnel feels low-friction
- the preview experience is convincing
- the product pages are SEO-ready
- the future backend contracts are already defined

Once this plan is approved, the next step should be to scaffold the Vite project and implement the design system, routing, i18n, and MSW contract layer before building the pages.