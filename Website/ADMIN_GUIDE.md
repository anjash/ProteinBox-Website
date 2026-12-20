# ProteinBox Website — Admin Editing Guide

All business details, product prices, subscription plans, nutrition info, photos, and social links are stored in **one single file**:

`src/config/storeConfig.ts`

You do not need to touch any other code files to update your menu or pricing.

---

## 1. How to Update Product Prices & Subscription Prices

Open `src/config/storeConfig.ts` and find the `PRODUCTS` array.

Each bowl (`Plant Power Bowl`, `All Rounder Bowl`, `Protein Max Bowl`) has:

```ts
singlePrice: null, // Change null to a number, e.g. 139
```

And under `subscriptions`, each plan (`7-Day Plan`, `15-Day Plan`, `30-Day Plan`) has:

```ts
{
  id: '7-day',
  label: '7-Day Plan',
  days: 7,
  mealsCount: 7,
  totalPrice: null, // Change null to a number, e.g. 999
  discountLabel: null, // Optional: e.g. 'Save 14%' (or keep null)
},
```

- When you enter a number (like `999`), the website automatically calculates and displays the per-meal price (`₹142.71 / meal`) and updates the Cart & WhatsApp checkout totals.
- No discount is applied unless you explicitly add a `discountLabel` and set your discounted `totalPrice`.

---

## 2. How to Update Protein Content, Macros & Ingredients

Inside each product in `src/config/storeConfig.ts`, update the `nutrition` and `ingredients` fields:

```ts
ingredients: [
  '100g Cooked Chicken',
  '50g Soya Chunks',
  '1 Boiled Egg',
  'Cucumber & Onion Salad',
],
nutrition: {
  protein: '63g',
  calories: '610 kcal',
  carbs: '36g',
  fats: '24g',
},
```

---

## 3. How to Update Food Photographs

1. Place your new `.jpg` or `.png` image inside `public/images/`.
2. Update the `image` field for that product in `src/config/storeConfig.ts`:
   ```ts
   image: '/images/your-new-photo.jpg',
   ```

---

## 4. How to Update Promotional Banner, Contact Links & Delivery Messages

In `src/config/storeConfig.ts`, under `STORE_CONFIG`:

- **Promotional Banner**: Edit `promoBanner.enabled` (`true` / `false`), `promoBanner.badge`, and `promoBanner.text`.
- **WhatsApp / Instagram / Facebook**: Edit `contact.whatsappDisplayNumber`, `contact.whatsappOrderNumber`, `contact.instagramUrl`, and `contact.facebookUrl`.
- **Delivery & Pincode Messages**: Edit `delivery.pincodeNotice` and `delivery.deliveryDisclaimer`.

---

## 5. Running & Building the Website Locally

```bash
npm install
npm run dev      # Start local preview server
npm run build    # Create production build in dist/
```
