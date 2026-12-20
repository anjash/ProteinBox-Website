import { CalendarCheck2, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../config/storeConfig';
import { formatPerMeal, formatPrice } from '../utils/pricing';

export function SubscriptionOverview() {
  return (
    <section
      id="subscriptions"
      className="border-b border-white/10 bg-[#0E0E12]/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E11D25]">
            Subscription Plans
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            Stay Consistent. Fuel Every Day.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Every ProteinBox bowl is available as a flexible 7-day, 15-day, or 30-day meal plan. Select your preferred plan directly on any bowl in the menu above.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl border border-white/10 bg-[#141418] p-6"
            >
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#E11D25]">
                    {product.category}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                    {product.name}
                  </h3>
                </div>
                <CalendarCheck2 className="h-6 w-6 text-[#FDE6C4]" />
              </div>

              <div className="space-y-3">
                {product.subscriptions.map((plan) => {
                  const perMeal = formatPerMeal(plan.totalPrice, plan.mealsCount);
                  return (
                    <div
                      key={plan.id}
                      className={`rounded-xl border p-4 ${
                        plan.isPopular
                          ? 'border-[#E11D25]/60 bg-[#E11D25]/10'
                          : 'border-white/10 bg-[#1A1A20]'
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
                        </div>
                        <span className="font-display text-2xl font-extrabold text-[#FDE6C4]">
                          {plan.totalPrice !== null
                            ? formatPrice(plan.totalPrice)
                            : 'Price TBD'}
                        </span>
                      </div>

                      <div className="mt-1.5 flex items-center justify-between text-xs text-zinc-400">
                        <span>{plan.mealsCount} meals</span>
                        <span>
                          {perMeal ?? 'Per-meal price TBD'}
                          {plan.discountLabel ? ` · ${plan.discountLabel}` : ''}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <a
                href="#menu"
                className="mt-5 block w-full rounded-xl border border-white/15 bg-[#0A0A0C] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#E11D25] hover:bg-[#E11D25]"
              >
                Order {product.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
