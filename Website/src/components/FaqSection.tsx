import { ChevronDown } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

export function FaqSection() {
  return (
    <section id="faq" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E11D25]">
            Frequently Asked Questions
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            Got Questions? We Have Answers.
          </h2>
        </div>

        <div className="space-y-3">
          {STORE_CONFIG.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-white/10 bg-[#141418] p-5 transition open:border-[#E11D25]/50"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-white">
                <span>{faq.question}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-zinc-400 transition-transform group-open:rotate-180 group-open:text-[#E11D25]" />
              </summary>
              <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-relaxed text-zinc-300">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
