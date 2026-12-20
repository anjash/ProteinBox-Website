import { Calendar, Dumbbell, Flame, Smartphone, Target } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

const ICON_MAP = {
  dumbbell: Dumbbell,
  flame: Flame,
  target: Target,
  smartphone: Smartphone,
  calendar: Calendar,
};

export function WhyProteinBox() {
  return (
    <section className="border-b border-white/10 bg-[#0E0E12]/55 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E11D25]">
            Why Choose ProteinBox
          </p>
          <h2 className="font-display mt-2 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            Built For Consistency &amp; Results
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Designed around the real needs of gym-goers, muscle builders, and busy professionals who refuse to compromise on nutrition.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {STORE_CONFIG.whyChooseUs.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-[#141418] p-6 transition hover:border-[#E11D25]/60 hover:bg-[#19191F]"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E11D25]/30 bg-[#E11D25]/10 text-[#E11D25] transition group-hover:bg-[#E11D25] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
