import { Facebook, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { buildWhatsAppContactUrl } from '../utils/whatsapp';

export function ContactFooter() {
  const whatsappUrl = buildWhatsAppContactUrl(
    'Hi ProteinBox! I would like to know more about your high-protein meal bowls.'
  );

  return (
    <footer id="contact" className="bg-[#070709] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={STORE_CONFIG.brand.logoPath}
                alt={`${STORE_CONFIG.brand.name} logo`}
                className="h-12 w-12 rounded-xl border border-white/15 object-cover"
              />
              <div>
                <span className="font-display block text-2xl font-extrabold uppercase tracking-wider text-white">
                  {STORE_CONFIG.brand.name}
                </span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E11D25]">
                  {STORE_CONFIG.brand.tagline}
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              {STORE_CONFIG.brand.shortDescription}
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#141418] px-3.5 py-2 text-xs font-medium text-zinc-300">
              <MapPin className="h-4 w-4 text-[#E11D25]" />
              <span>Service Area: {STORE_CONFIG.brand.serviceArea}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <a href="#menu" className="transition hover:text-white">
                  Our Menu
                </a>
              </li>
              <li>
                <a href="#subscriptions" className="transition hover:text-white">
                  Subscription Plans
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="transition hover:text-white">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#about" className="transition hover:text-white">
                  About ProteinBox
                </a>
              </li>
              <li>
                <a href="#faq" className="transition hover:text-white">
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Have a question about bowls, macros, or delivery availability? Reach out directly on WhatsApp.
            </p>

            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                <Phone className="h-4 w-4 text-[#E11D25]" />
                <span>WhatsApp: {STORE_CONFIG.contact.whatsappDisplayNumber}</span>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-black transition hover:bg-[#20BD5A] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={STORE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow ProteinBox on Instagram"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#141418] px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-[#E11D25] hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-[#E11D25]" />
                  <span>Instagram</span>
                </a>

                <a
                  href={STORE_CONFIG.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow ProteinBox on Facebook"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#141418] px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-[#E11D25] hover:text-white"
                >
                  <Facebook className="h-4 w-4 text-[#E11D25]" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {STORE_CONFIG.brand.name}. All rights reserved.
          </p>
          <p>{STORE_CONFIG.delivery.deliveryDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
