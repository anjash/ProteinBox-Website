import { STORE_CONFIG } from '../config/storeConfig';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E11D25]">
            How It Works
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            Simple WhatsApp Ordering
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            No complicated checkout gates. Build your order, enter your pincode, and send everything straight to our team on WhatsApp.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STORE_CONFIG.howItWorks.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-white/10 bg-[#141418] p-6"
            >
              <span className="font-display text-4xl font-extrabold text-[#E11D25]">
                {item.step}
              </span>
              <h3 className="font-display mt-3 text-2xl font-bold uppercase text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
