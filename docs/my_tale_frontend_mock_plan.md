# My Tale — Frontend-First Implementation Plan (Mock Driven)

## 🚨 Core Objective
Build a **fully functional UI/UX experience FIRST** using mock data.

DO NOT wait for backend.
DO NOT block on AI.
DO NOT block on Stripe.

Goal:
👉 Make the product feel real end-to-end.

---

## 🧱 Tech Stack

- Vite + React + TypeScript
- react-router-dom
- zustand (state)
- @tanstack/react-query
- react-hook-form + zod
- i18next (multilingual)
- framer-motion
- react-helmet-async

---

## 🎨 Design System (From Your Uploaded Theme)

Primary: #7EC9FF  
Dark Blue: #1F4068  
Accent Gold: #FFD86B  
Background: #F7FBFF  
Text: #22324A  
White: #FFFFFF  

---

## 🌍 Routing

/
/books  
/books/:slug  
/create/:slug  
/create/:slug/details  
/create/:slug/photos  
/create/:slug/preview  
/cart  
/checkout  
/order/success  
/preview/:previewId  

---

## 🧠 Global State (Zustand)

product  
childProfile  
photos  
preview  
cart  

Persist in localStorage.

---

## 🔄 User Flow

1. Landing page  
2. Select book  
3. Customize child  
4. Upload photos  
5. Generate preview  
6. View preview  
7. Add to cart  
8. Checkout  
9. Success  

---

## 📦 MOCK API LAYER

Create: src/services/mockApi.ts

Example:

export const getProducts = async () => [
  {
    id: "1",
    slug: "bedtime-adventure",
    name: "Bedtime Adventure",
    languages: ["en", "fr", "ar", "fa"],
    price: 29,
    image: "/mock/book1.png"
  }
];

export const createPreview = async () => ({
  previewId: "preview-123",
  status: "draft"
});

export const generatePreview = async () => {
  await new Promise(r => setTimeout(r, 2000));
  return { status: "completed" };
};

export const getPreviewPages = async () => ({
  pages: [
    {
      pageNumber: 1,
      imageUrl: "/mock/page1.png",
      text: "Once upon a time, Ali..."
    }
  ]
});

---

## 🧩 Story Template (Frontend Mock)

Use placeholders:

"Once upon a time {{childName}}..."

Editable fields:
- favoriteThing
- friendName

---

## ✍️ Customization

- Dedication page
- Limited editable text fields
- No full free editing

---

## 🖼 Photo Upload UX

- drag & drop
- preview thumbnails
- remove/reupload
- fake validation

---

## 📖 Preview

- flipbook UI
- next/prev navigation
- animation
- watermark

---

## 🛒 Cart (Mock)

items + total

---

## 💳 Checkout (Mock)

simulate success → redirect to /order/success

---

## 🔁 Abandonment Strategy

Show modal:
"Enter email to save your book"

Mock API:

captureEmail()

---

## 📚 Dynamic Products

Do NOT hardcode books.
Load from mock API.

---

## 🌐 Multilingual

i18next with:
en / fr / ar / fa

---

## ⚠️ API PLACEHOLDERS

/api/products  
/api/previews  
/api/upload  
/api/generate  
/api/cart  
/api/checkout  

---

## 🚀 Build Order

1. Home  
2. Product page  
3. Wizard  
4. Upload  
5. Preview  
6. Cart  
7. Checkout  

---

## 🧠 Final Rule

Make it feel real before making it real.

---

END