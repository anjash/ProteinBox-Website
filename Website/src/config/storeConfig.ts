/**
 * ============================================================================
 * PROTEINBOX — CENTRAL STORE CONFIGURATION
 * ============================================================================
 * Edit this file to update:
 * - Product prices, subscription prices, descriptions, protein & nutrition info
 * - Food photographs (place images in /public/images/ and update the path)
 * - Promotional banner text
 * - WhatsApp, Instagram, and Facebook links
 * - Delivery & pincode messages
 *
 * NOTE:
 * - Set any price to a number (e.g. 149) when ready, or keep as `null` to
 *   display "Price to be updated" without inventing values.
 * - Discounts are NOT applied automatically unless you set `discountLabel`.
 * ============================================================================
 */

export type ProductCategory = 'Vegetarian' | 'Non-vegetarian';

export interface SubscriptionPlan {
  id: string;
  label: string;
  days: number;
  mealsCount: number;
  /** Set a number (e.g. 999) or keep null until final pricing is decided */
  totalPrice: number | null;
  /** Optional badge like "Save 14%" — leave null if no discount is configured */
  discountLabel: string | null;
  isPopular?: boolean;
}

export interface NutritionInfo {
  /** e.g. "45g" or null if pending */
  protein: string | null;
  /** e.g. "540 kcal" or null if pending */
  calories: string | null;
  /** e.g. "42g" or null if pending */
  carbs: string | null;
  /** e.g. "18g" or null if pending */
  fats: string | null;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  badge?: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  /** Editable list of ingredients */
  ingredients: string[];
  nutrition: NutritionInfo;
  /** Set a number (e.g. 139) or keep null until final pricing is decided */
  singlePrice: number | null;
  /** Optional struck-through regular price (e.g. 179) */
  originalPrice?: number | null;
  subscriptions: SubscriptionPlan[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  rating: number;
  bowl: string;
  comment: string;
  date: string;
  verified?: boolean;
}

export const STORE_CONFIG = {
  brand: {
    name: 'ProteinBox',
    tagline: 'Your Daily Protein Intake Partner',
    heroHeadline: 'Fuel Your Goals. One Bowl at a Time.',
    heroSubheadline:
      'Freshly prepared, protein-packed meals designed for your fitness journey.',
    logoPath: '/images/logo.jpg',
    serviceArea: 'Pincode-verified delivery',
    customerRating: '4.4/5',
    bowlsDelivered: '100+',
    instagramHandle: '@proteinbox_ccu',
    shortDescription:
      'ProteinBox crafts fresh, high-protein meal bowls tailored for gym-goers, athletes, and health-conscious individuals.',
  },

  promoBanner: {
    enabled: true,
    badge: 'FRESHLY PREPARED DAILY',
    text: 'High-protein meal bowls & flexible subscription plans — freshly prepared daily for your fitness goals.',
  },

  contact: {
    /** Displayed on the website Contact section */
    whatsappDisplayNumber: '8961140041',
    /** Used for https://wa.me/<number> checkout & contact links */
    whatsappOrderNumber: '918961140041',
    instagramUrl: 'https://www.instagram.com/proteinbox_ccu?dmpr=a2pxdWpiYmgzdXE=',
    /**
     * Optional: Paste a free Behold.so JSON feed URL (e.g. "https://feeds.behold.so/YOUR_FEED_ID")
     * or an Instagram Graph API endpoint to automatically load ALL @proteinbox_ccu posts.
     * Leave null to use the built-in featured posts.
     */
    instagramFeedUrl: null as string | null,
    facebookUrl: 'https://www.facebook.com/profile.php?id=61597415824793',
  },

  reviews: {
    /**
     * Optional: Paste a Formspree / Google Apps Script / API endpoint URL to collect
     * reviews centrally. Customers can also send their review directly to your WhatsApp.
     */
    submitEndpoint: null as string | null,
  },

  delivery: {
    pincodeNotice:
      'Please enter your delivery pincode to proceed. Our team will verify your delivery location before confirming your order.',
    deliveryDisclaimer:
      'Delivery charges apply and will be communicated after location verification.',
  },

  whyChooseUs: [
    {
      title: 'High-Protein Meals',
      description:
        'Macro-focused bowls engineered to help you hit your daily protein targets effortlessly.',
      icon: 'dumbbell' as const,
    },
    {
      title: 'Freshly Prepared Ingredients',
      description:
        'Cooked fresh every day using quality ingredients with zero unnecessary fillers.',
      icon: 'flame' as const,
    },
    {
      title: 'Fitness-Focused Nutrition',
      description:
        'Built for muscle gain, fat loss, and sustained energy without compromising on taste.',
      icon: 'target' as const,
    },
    {
      title: 'Convenient Ordering',
      description:
        'Browse bowls, pick your plan, and send your order directly via WhatsApp in seconds.',
      icon: 'smartphone' as const,
    },
    {
      title: 'Flexible Subscriptions',
      description:
        'Choose single bowls or lock in consistency with 7-day, 15-day, or 30-day plans.',
      icon: 'calendar' as const,
    },
  ],

  howItWorks: [
    {
      step: '01',
      title: 'Choose Your Bowl & Plan',
      description:
        'Pick from our three signature bowls and select either a Single Bowl or a 7, 15, or 30-day subscription.',
    },
    {
      step: '02',
      title: 'Enter Pincode & Details',
      description:
        'Add your 6-digit delivery pincode, contact number, and full delivery address in the cart.',
    },
    {
      step: '03',
      title: 'Proceed to WhatsApp',
      description:
        'Send your pre-filled order directly to our official WhatsApp. No manual typing required.',
    },
    {
      step: '04',
      title: 'Location Check & Confirmation',
      description:
        'Our team verifies your delivery location, shares applicable delivery charges, and confirms your order.',
    },
  ],

  faqs: [
    {
      question: 'How do I order?',
      answer:
        'Select your preferred bowl(s), choose either Single Bowl or a Subscription Plan, add them to your cart, fill in your delivery details and 6-digit pincode, and click "Proceed to WhatsApp". Your order details will be pre-filled in WhatsApp ready to send.',
    },
    {
      question: 'Do you offer subscriptions?',
      answer:
        'Yes! Every bowl is available as a Single Bowl or as a 7-day, 15-day, or 30-day subscription plan so you can stay consistent with your fitness nutrition.',
    },
    {
      question: 'Do you deliver everywhere?',
      answer:
        'Delivery availability depends on your location. Enter your 6-digit pincode during checkout and our team will personally verify delivery availability for your exact address before confirming.',
    },
    {
      question: 'How are delivery charges calculated?',
      answer:
        'Delivery charges apply based on your delivery location. Once you submit your order on WhatsApp, our team will verify your pincode and communicate the exact delivery charge before confirming.',
    },
    {
      question: 'How do I confirm my order?',
      answer:
        'Opening WhatsApp sends your order request to our team—it is not automatically confirmed. Your order is confirmed only after our team verifies your delivery location and confirms the final payable amount with you on WhatsApp.',
    },
  ] satisfies FaqItem[],
};

export const PRODUCTS: Product[] = [
  {
    id: 'plant-power-bowl',
    name: 'Plant Power Bowl',
    category: 'Vegetarian',
    badge: 'New Launch',
    image: '/images/plant-power-bowl.jpg',
    imageAlt: 'ProteinBox Plant Power Bowl — Veg Protein Bowl',
    shortDescription:
      'A hearty, plant-forward protein bowl crafted with paneer cubes, soya chunks, chickpeas, and fresh salad.',
    ingredients: [
      'Paneer Cubes',
      'Soya Chunks',
      'Chickpeas',
      'Cucumber & Onion Salad',
    ],
    nutrition: {
      protein: '≈45g',
      calories: '≈540 kcal',
      carbs: '≈42g',
      fats: '≈18g',
    },
    singlePrice: 119,
    originalPrice: 149,
    subscriptions: [
      {
        id: '7-day',
        label: '7-Day Plan',
        days: 7,
        mealsCount: 7,
        totalPrice: null,
        discountLabel: null,
      },
      {
        id: '15-day',
        label: '15-Day Plan',
        days: 15,
        mealsCount: 15,
        totalPrice: null,
        discountLabel: null,
        isPopular: true,
      },
      {
        id: '30-day',
        label: '30-Day Plan',
        days: 30,
        mealsCount: 30,
        totalPrice: null,
        discountLabel: null,
      },
    ],
  },
  {
    id: 'all-rounder-bowl',
    name: 'All Rounder Bowl',
    category: 'Non-vegetarian',
    badge: 'Balanced Daily Fuel',
    image: '/images/all-rounder-bowl.jpg',
    imageAlt: 'ProteinBox All Rounder Bowl',
    shortDescription:
      'A balanced high-protein daily meal bowl with cooked chicken, soya chunks, boiled egg, and fresh salad.',
    ingredients: [
      '100g Cooked Chicken',
      '50g Soya Chunks (= 100g after cooking)',
      '1 Boiled Egg',
      'Cucumber & Onion Salad',
    ],
    nutrition: {
      protein: '≈63g',
      calories: '≈610 kcal',
      carbs: '≈36g',
      fats: '≈24g',
    },
    singlePrice: 139,
    subscriptions: [
      {
        id: '7-day',
        label: '7-Day Plan',
        days: 7,
        mealsCount: 7,
        totalPrice: 999,
        discountLabel: 'Save 14%',
      },
      {
        id: '15-day',
        label: '15-Day Plan',
        days: 15,
        mealsCount: 15,
        totalPrice: 2099,
        discountLabel: 'Save 24%',
        isPopular: true,
      },
      {
        id: '26-day',
        label: '26-Day Plan',
        days: 26,
        mealsCount: 26,
        totalPrice: 3599,
        discountLabel: 'Save 25%',
      },
    ],
  },
  {
    id: 'protein-max-bowl',
    name: 'Protein Max Bowl',
    category: 'Non-vegetarian',
    badge: 'High Protein Special',
    image: '/images/protein-max-bowl.jpg',
    imageAlt: 'ProteinBox Protein Max Bowl — Chicken-Egg Bowl',
    shortDescription:
      'Our highest-protein bowl loaded with 250g grilled chicken, 2 boiled eggs, and crisp salad.',
    ingredients: [
      '250g Grilled Chicken',
      '2 Boiled Eggs',
      'Cucumber, Onion & Tomato Salad',
    ],
    nutrition: {
      protein: '≈88g',
      calories: '≈560 kcal',
      carbs: '≈4g',
      fats: '≈20g',
    },
    singlePrice: 199,
    originalPrice: 229,
    subscriptions: [
      {
        id: '7-day',
        label: '7-Day Plan',
        days: 7,
        mealsCount: 7,
        totalPrice: 1399,
        discountLabel: null,
      },
      {
        id: '15-day',
        label: '15-Day Plan',
        days: 15,
        mealsCount: 15,
        totalPrice: 2899,
        discountLabel: null,
        isPopular: true,
      },
      {
        id: '24-day',
        label: '24-Day Plan',
        days: 24,
        mealsCount: 24,
        totalPrice: 4599,
        discountLabel: null,
      },
    ],
  },
];

/**
 * Add approved real customer reviews here so every visitor sees them.
 * Leave empty until you receive real customer reviews.
 */
export const VERIFIED_REVIEWS: CustomerReview[] = [];
