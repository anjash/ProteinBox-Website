import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Subscriptions', href: '#subscriptions' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0C]/90 backdrop-blur-md">
      {STORE_CONFIG.promoBanner.enabled && (
        <div className="bg-[#E11D25] px-4 py-1.5 text-center text-xs font-medium tracking-wide text-white">
          <span className="mr-2 inline-block rounded bg-black/30 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
            {STORE_CONFIG.promoBanner.badge}
          </span>
          <span>{STORE_CONFIG.promoBanner.text}</span>
        </div>
      )}

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a href="#top" className="flex items-center gap-3 focus:outline-none">
          <img
            src={STORE_CONFIG.brand.logoPath}
            alt={`${STORE_CONFIG.brand.name} logo`}
            className="h-11 w-11 rounded-lg border border-white/15 object-cover"
          />
          <div className="leading-tight">
            <span className="font-display block text-xl font-extrabold uppercase tracking-wider text-white">
              {STORE_CONFIG.brand.name}
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E11D25]">
              {STORE_CONFIG.brand.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping cart with ${totalItems} items`}
            className="relative inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#16161A] px-3.5 py-2 text-sm font-semibold text-white transition hover:border-[#E11D25] hover:bg-[#1E1E24]"
          >
            <ShoppingBag className="h-4 w-4 text-[#E11D25]" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E11D25] px-1.5 text-xs font-bold text-white">
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#16161A] p-2 text-zinc-200 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#111114] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 transition hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
