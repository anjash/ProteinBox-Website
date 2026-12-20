import { useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import type { Product, SubscriptionPlan } from '../config/storeConfig';
import { useCart, type PurchaseType } from '../context/CartContext';
import { formatPerMeal, formatPrice } from '../utils/pricing';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, openCart } = useCart();

  const [purchaseType, setPurchaseType] = useState<PurchaseType>('Single Bowl');
  const [selectedPlanId, setSelectedPlanId] = useState<SubscriptionPlan['id']>(
    product.subscriptions.find((s) => s.isPopular)?.id ?? product.subscriptions[0].id
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const selectedPlan =
    product.subscriptions.find((s) => s.id === selectedPlanId) ??
    product.subscriptions[0];

  const isVeg = product.category === 'Vegetarian';

  const handleAdd = () => {
    addToCart({
      product,
      purchaseType,
      subscription: purchaseType === 'Subscription' ? selectedPlan : undefined,
      quantity,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141418] transition duration-300 hover:border-white/25">
      {/* Food Photograph */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#0A0A0C] p-2">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-contain object-center transition duration-500 hover:scale-[1.02]"
        />

        {/* Category Indicator */}
        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/15 bg-black/80 px-3 py-1 backdrop-blur-sm">
          <span
            className={`inline-flex h-2.5 w-2.5 rounded-full ${
              isVeg ? 'bg-emerald-500' : 'bg-[#E11D25]'
            }`}
          />
          <span className="text-xs font-semibold tracking-wide text-white">
            {product.category}
          </span>
        </div>

        {product.badge && (
          <div className="absolute right-3 top-3 rounded-full bg-[#E11D25] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow">
            {product.badge}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white">
            {product.name}
          </h3>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {product.shortDescription}
        </p>

        {/* Nutrition & Ingredients (Editable Placeholders) */}
        <div className="mt-5 rounded-xl border border-white/10 bg-[#0E0E12] p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#FDE6C4]">
              Nutrition Information
            </span>
            <span className="text-[11px] text-zinc-500">Per Bowl</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
            <div className="rounded-lg bg-[#16161B] p-2">
              <span className="block text-[10px] uppercase text-zinc-400">Protein</span>
              <span className="mt-0.5 block text-xs font-bold text-white">
                {product.nutrition.protein ?? 'TBD'}
              </span>
            </div>
            <div className="rounded-lg bg-[#16161B] p-2">
              <span className="block text-[10px] uppercase text-zinc-400">Calories</span>
              <span className="mt-0.5 block text-xs font-bold text-white">
                {product.nutrition.calories ?? 'TBD'}
              </span>
            </div>
            <div className="rounded-lg bg-[#16161B] p-2">
              <span className="block text-[10px] uppercase text-zinc-400">Carbs</span>
              <span className="mt-0.5 block text-xs font-bold text-white">
                {product.nutrition.carbs ?? 'TBD'}
              </span>
            </div>
            <div className="rounded-lg bg-[#16161B] p-2">
              <span className="block text-[10px] uppercase text-zinc-400">Fats</span>
              <span className="mt-0.5 block text-xs font-bold text-white">
                {product.nutrition.fats ?? 'TBD'}
              </span>
            </div>
          </div>

          <p className="mt-2.5 text-xs text-zinc-400">
            <span className="font-semibold text-zinc-300">Ingredients: </span>
            {product.ingredients.join(', ')}
          </p>
        </div>

        {/* Purchase Mode Switcher: Single Bowl vs Subscription Plans */}
        <div className="mt-5">
          <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-300">
            Select Purchase Option
          </span>
          <div
            role="tablist"
            aria-label={`Purchase options for ${product.name}`}
            className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#0A0A0C] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={purchaseType === 'Single Bowl'}
              onClick={() => setPurchaseType('Single Bowl')}
              className={`rounded-lg py-2 text-xs font-bold uppercase tracking-wider transition ${
                purchaseType === 'Single Bowl'
                  ? 'bg-[#E11D25] text-white shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Single Bowl
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={purchaseType === 'Subscription'}
              onClick={() => setPurchaseType('Subscription')}
              className={`rounded-lg py-2 text-xs font-bold uppercase tracking-wider transition ${
                purchaseType === 'Subscription'
                  ? 'bg-[#E11D25] text-white shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Subscription
            </button>
          </div>
        </div>

        {/* Pricing Display */}
        <div className="mt-4 flex-1">
          {purchaseType === 'Single Bowl' ? (
            <div className="rounded-xl border border-white/10 bg-[#1A1A20] p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Single Bowl Price
                </span>
                <div className="flex items-baseline gap-2">
                  {product.originalPrice != null && (
                    <span className="font-display text-lg font-bold text-[#E11D25] line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                  <span className="font-display text-3xl font-extrabold text-[#FDE6C4]">
                    {product.singlePrice !== null
                      ? formatPrice(product.singlePrice)
                      : 'Price TBD'}
                  </span>
                </div>
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Freshly prepared single serving. Delivery charges confirmed after pincode check.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {product.subscriptions.map((plan) => {
                const isSelected = plan.id === selectedPlan.id;
                const perMeal = formatPerMeal(plan.totalPrice, plan.mealsCount);
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-[#E11D25] bg-[#E11D25]/10'
                        : 'border-white/10 bg-[#1A1A20] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">
                          {plan.label}
                        </span>
                        {plan.isPopular && (
                          <span className="inline-flex items-center gap-1 rounded bg-[#E11D25] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                            <Sparkles className="h-2.5 w-2.5" />
                            Popular
                          </span>
                        )}
                        {plan.discountLabel && (
                          <span className="rounded bg-[#FDE6C4]/15 px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#FDE6C4]">
                            {plan.discountLabel}
                          </span>
                        )}
                      </div>
                      <span className="font-display text-xl font-extrabold text-[#FDE6C4]">
                        {plan.totalPrice !== null
                          ? formatPrice(plan.totalPrice)
                          : 'Price TBD'}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-xs text-zinc-400">
                      <span>{plan.mealsCount} meals total</span>
                      {perMeal ? (
                        <span className="font-medium text-zinc-300">{perMeal}</span>
                      ) : (
                        <span>Per-meal price TBD</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Quantity & Add to Cart */}
        <div className="mt-6 flex items-center gap-3 pt-2">
          <div className="flex items-center rounded-xl border border-white/15 bg-[#0A0A0C]">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label={`Decrease quantity for ${product.name}`}
              className="p-3 text-zinc-300 transition hover:text-white"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span
              className="min-w-8 text-center text-sm font-bold text-white"
              aria-label="Selected quantity"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label={`Increase quantity for ${product.name}`}
              className="p-3 text-zinc-300 transition hover:text-white"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#E11D25] px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#C8171E] focus:outline-none focus:ring-2 focus:ring-[#E11D25] focus:ring-offset-2 focus:ring-offset-[#141418]"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>

        {justAdded && (
          <button
            type="button"
            onClick={openCart}
            className="mt-2.5 w-full text-center text-xs font-semibold text-[#FDE6C4] underline-offset-4 hover:underline"
          >
            View Cart &amp; Proceed to Checkout →
          </button>
        )}
      </div>
    </article>
  );
}
