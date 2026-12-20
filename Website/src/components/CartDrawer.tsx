import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ExternalLink,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/pricing';
import { buildWhatsAppOrderUrl, type CustomerDetails } from '../utils/whatsapp';

const PINCODE_REGEX = /^\d{6}$/;

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    hasPendingPrices,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    contactNumber: '',
    address: '',
    pincode: '',
    instructions: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [whatsappLaunched, setWhatsappLaunched] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const isPincodeValid = PINCODE_REGEX.test(customer.pincode.trim());

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (items.length === 0) {
      setErrorMsg('Your cart is empty. Please add at least one bowl or plan.');
      return;
    }
    if (!customer.name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!customer.contactNumber.trim() || customer.contactNumber.trim().length < 10) {
      setErrorMsg('Please enter a valid 10-digit WhatsApp / contact number.');
      return;
    }
    if (!customer.address.trim()) {
      setErrorMsg('Please enter your full delivery address.');
      return;
    }
    if (!isPincodeValid) {
      setErrorMsg('Please enter a valid 6-digit Indian delivery pincode.');
      return;
    }

    const url = buildWhatsAppOrderUrl(items, customer);
    window.open(url, '_blank', 'noopener,noreferrer');
    setWhatsappLaunched(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart and Checkout"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCart();
      }}
    >
      <div className="flex h-[100dvh] w-full max-w-lg flex-col border-l border-white/10 bg-[#0E0E12] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#E11D25]" />
            <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-white">
              Your Cart ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="rounded-lg border border-white/10 bg-[#16161A] p-2 text-zinc-300 transition hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 rounded-2xl border border-white/10 bg-[#16161A] p-4">
                <ShoppingBag className="h-8 w-8 text-zinc-500" />
              </div>
              <p className="font-display text-2xl font-bold uppercase text-white">
                Your Cart Is Empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-zinc-400">
                Explore our three high-protein bowls and pick a single bowl or subscription plan.
              </p>
              <a
                href="#menu"
                onClick={closeCart}
                className="mt-5 rounded-xl bg-[#E11D25] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#C8171E]"
              >
                Explore Our Bowls
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Cart Items */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Order Review
                  </span>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-medium text-zinc-400 underline-offset-4 hover:text-[#E11D25] hover:underline"
                  >
                    Clear Cart
                  </button>
                </div>

                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3.5 rounded-xl border border-white/10 bg-[#141418] p-3.5"
                  >
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="h-20 w-20 shrink-0 rounded-lg border border-white/10 object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-lg font-bold uppercase text-white">
                            {item.productName}
                          </h3>
                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                                item.purchaseType === 'Subscription'
                                  ? 'bg-[#E11D25]/20 text-[#FDE6C4]'
                                  : 'bg-white/10 text-zinc-300'
                              }`}
                            >
                              {item.purchaseType}
                            </span>
                            {item.subscriptionLabel && (
                              <span className="text-xs font-semibold text-[#FDE6C4]">
                                {item.subscriptionLabel}
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.productName} from cart`}
                          className="p-1 text-zinc-500 transition hover:text-[#E11D25]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-lg border border-white/10 bg-[#0A0A0C]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-zinc-300 hover:text-white"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-7 text-center text-xs font-bold text-white">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-zinc-300 hover:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="font-display text-lg font-extrabold text-[#FDE6C4]">
                          {item.unitPrice !== null
                            ? formatPrice(item.unitPrice * item.quantity)
                            : 'Price TBD'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Subtotal & Delivery Disclaimer */}
              <div className="rounded-xl border border-white/10 bg-[#141418] p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-zinc-300">Subtotal</span>
                  <span className="font-display text-2xl font-extrabold text-[#FDE6C4]">
                    {hasPendingPrices
                      ? subtotal > 0
                        ? `₹${subtotal.toLocaleString('en-IN')} + TBD`
                        : 'To be confirmed'
                      : `₹${subtotal.toLocaleString('en-IN')}`}
                  </span>
                </div>
                <p className="mt-2 border-t border-white/10 pt-2 text-xs leading-relaxed text-zinc-400">
                  {STORE_CONFIG.delivery.deliveryDisclaimer}
                </p>
              </div>

              {/* Pincode & Customer Checkout Form */}
              <form id="whatsapp-checkout-form" onSubmit={handleCheckout} className="space-y-4">
                <div className="border-t border-white/10 pt-4">
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                    Delivery Details
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="pb-name"
                    className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="pb-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={customer.name}
                    onChange={(e) =>
                      setCustomer((c) => ({ ...c, name: e.target.value }))
                    }
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-white/15 bg-[#141418] px-3.5 py-2.5 text-base text-white placeholder:text-zinc-500 focus:border-[#E11D25] focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pb-phone"
                    className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    WhatsApp / Contact Number *
                  </label>
                  <input
                    id="pb-phone"
                    name="tel"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={customer.contactNumber}
                    onChange={(e) =>
                      setCustomer((c) => ({ ...c, contactNumber: e.target.value }))
                    }
                    placeholder="e.g. 9876543210"
                    className="w-full rounded-xl border border-white/15 bg-[#141418] px-3.5 py-2.5 text-base text-white placeholder:text-zinc-500 focus:border-[#E11D25] focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pb-address"
                    className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Full Delivery Address *
                  </label>
                  <textarea
                    id="pb-address"
                    name="address"
                    autoComplete="street-address"
                    required
                    rows={2}
                    value={customer.address}
                    onChange={(e) =>
                      setCustomer((c) => ({ ...c, address: e.target.value }))
                    }
                    placeholder="House/Flat no., street, landmark, area"
                    className="w-full rounded-xl border border-white/15 bg-[#141418] px-3.5 py-2.5 text-base text-white placeholder:text-zinc-500 focus:border-[#E11D25] focus:outline-none sm:text-sm"
                  />
                </div>

                {/* Mandatory 6-Digit Indian Pincode */}
                <div className="rounded-xl border border-[#E11D25]/40 bg-[#E11D25]/5 p-3.5">
                  <label
                    htmlFor="pb-pincode"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FDE6C4]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#E11D25]" />
                    <span>Delivery Pincode (6 Digits) *</span>
                  </label>
                  <input
                    id="pb-pincode"
                    name="postal-code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={6}
                    required
                    value={customer.pincode}
                    onChange={(e) => {
                      const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 6);
                      setCustomer((c) => ({ ...c, pincode: digitsOnly }));
                    }}
                    placeholder="e.g. 700028"
                    className="w-full rounded-xl border border-white/20 bg-[#0A0A0C] px-3.5 py-2.5 text-base font-bold tracking-widest text-white placeholder:font-normal placeholder:tracking-normal placeholder:text-zinc-500 focus:border-[#E11D25] focus:outline-none sm:text-sm"
                  />
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {STORE_CONFIG.delivery.pincodeNotice}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="pb-instructions"
                    className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Delivery Instructions (Optional)
                  </label>
                  <input
                    id="pb-instructions"
                    type="text"
                    value={customer.instructions}
                    onChange={(e) =>
                      setCustomer((c) => ({ ...c, instructions: e.target.value }))
                    }
                    placeholder="Preferred time slot, gate instructions, etc."
                    className="w-full rounded-xl border border-white/15 bg-[#141418] px-3.5 py-2.5 text-base text-white placeholder:text-zinc-500 focus:border-[#E11D25] focus:outline-none sm:text-sm"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-[#E11D25] bg-[#E11D25]/15 p-3 text-xs text-white"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D25]" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {whatsappLaunched && (
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs leading-relaxed text-emerald-200">
                    WhatsApp has been opened with your pre-filled order.{' '}
                    <strong>Your order is not confirmed yet</strong> — our team will verify your delivery location and confirm the final payable amount on WhatsApp.
                  </div>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Sticky Footer Checkout CTA */}
        {items.length > 0 && (
          <div className="border-t border-white/10 bg-[#0A0A0C] px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <p className="mb-2.5 text-[11px] text-zinc-400">
              {STORE_CONFIG.delivery.deliveryDisclaimer}
            </p>
            <button
              type="submit"
              form="whatsapp-checkout-form"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-black transition hover:bg-[#20BD5A] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-[#0A0A0C]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Proceed to WhatsApp</span>
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
