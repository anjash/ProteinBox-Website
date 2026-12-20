import { PRODUCTS } from '../config/storeConfig';
import { ProductCard } from './ProductCard';

export function MenuSection() {
  return (
    <section id="menu" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E11D25]">
              Our Menu
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              Three Signature High-Protein Bowls
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Switch between <strong className="text-white">Single Bowl</strong> and{' '}
            <strong className="text-[#FDE6C4]">Subscription Plans</strong> on any bowl below, then add to your cart.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
