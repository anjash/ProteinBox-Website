import { ShieldCheck, UtensilsCrossed } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-white/10 bg-[#0E0E12]/55 py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0C] p-6 text-center shadow-xl">
            <img
              src={STORE_CONFIG.brand.logoPath}
              alt="ProteinBox Brand Identity"
              className="mx-auto h-56 w-56 rounded-2xl object-contain sm:h-64 sm:w-64"
            />
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-[#E11D25]">
              {STORE_CONFIG.brand.tagline}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E11D25]">
            About ProteinBox
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            Nutrition Engineered For Your Fitness Journey
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300">
            {STORE_CONFIG.brand.shortDescription}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Whether you are bulking, cutting, or simply trying to hit your daily protein intake without spending hours meal-prepping, ProteinBox delivers freshly prepared, clean, high-protein bowls straight to your doorstep after quick location verification.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#141418] p-4">
              <UtensilsCrossed className="mt-0.5 h-5 w-5 shrink-0 text-[#E11D25]" />
              <div>
                <h3 className="text-sm font-bold text-white">Clean, Fresh Prep</h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Prepared fresh with quality protein sources and balanced sides.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#141418] p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#E11D25]" />
              <div>
                <h3 className="text-sm font-bold text-white">Verified Local Delivery</h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Serving {STORE_CONFIG.brand.serviceArea} with personal pincode checks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
