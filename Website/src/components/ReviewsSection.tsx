import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Send, Star } from 'lucide-react';
import {
  PRODUCTS,
  STORE_CONFIG,
  VERIFIED_REVIEWS,
  type CustomerReview,
} from '../config/storeConfig';
import { buildWhatsAppContactUrl } from '../utils/whatsapp';

const LOCAL_REVIEWS_KEY = 'proteinbox_customer_reviews_v1';

function loadLocalReviews(): CustomerReview[] {
  try {
    const raw = localStorage.getItem(LOCAL_REVIEWS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ReviewsSection() {
  const [localReviews, setLocalReviews] = useState<CustomerReview[]>(loadLocalReviews);
  const [name, setName] = useState('');
  const [bowl, setBowl] = useState(PRODUCTS[0]?.name ?? 'Plant Power Bowl');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submittedReview, setSubmittedReview] = useState<CustomerReview | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(localReviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [localReviews]);

  const allReviews = [...localReviews, ...VERIFIED_REVIEWS];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Simple honeypot bot check
    if (honeypot.trim() !== '') {
      return;
    }

    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!comment.trim() || comment.trim().length < 10) {
      setErrorMsg('Please write at least a short review (10+ characters).');
      return;
    }

    const newReview: CustomerReview = {
      id: `rev-${Date.now()}`,
      name: name.trim(),
      rating,
      bowl,
      comment: comment.trim(),
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      verified: false,
    };

    setLocalReviews((prev) => [newReview, ...prev]);
    setSubmittedReview(newReview);
    setName('');
    setComment('');
    setRating(5);

    if (STORE_CONFIG.reviews.submitEndpoint) {
      try {
        await fetch(STORE_CONFIG.reviews.submitEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newReview),
        });
      } catch {
        // Fallback to WhatsApp notification link shown below
      }
    }
  };

  const whatsappReviewUrl = submittedReview
    ? buildWhatsAppContactUrl(
        [
          'PROTEINBOX — CUSTOMER REVIEW',
          '',
          `Name: ${submittedReview.name}`,
          `Bowl: ${submittedReview.bowl}`,
          `Rating: ${submittedReview.rating}/5 Stars`,
          `Review: ${submittedReview.comment}`,
        ].join('\n')
      )
    : '';

  return (
    <section
      id="reviews"
      className="border-b border-white/10 bg-[#0E0E12]/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E11D25]">
              Customer Reviews
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              Real Feedback From Real Customers
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-[#141418] px-5 py-3.5">
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${
                    star <= 4
                      ? 'fill-[#FDE6C4] text-[#FDE6C4]'
                      : 'fill-[#FDE6C4]/40 text-[#FDE6C4]'
                  }`}
                />
              ))}
            </div>
            <div className="text-xs">
              <span className="font-bold text-white">
                {STORE_CONFIG.brand.customerRating} Rating
              </span>
              <span className="mx-2 text-zinc-600">·</span>
              <span className="text-zinc-300">
                {STORE_CONFIG.brand.bowlsDelivered} Bowls Delivered
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Review Form */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/10 bg-[#141418] p-6"
            >
              <h3 className="font-display text-2xl font-bold uppercase text-white">
                Leave a Review
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Tried our bowls? Rate your experience and share honest feedback.
              </p>

              {/* Honeypot field hidden from real users */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              {/* Star Picker */}
              <div className="mt-5">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Your Rating *
                </span>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = star <= (hoverRating || rating);
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        aria-label={`Rate ${star} out of 5 stars`}
                        className="rounded-lg p-1 transition hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#E11D25]"
                      >
                        <Star
                          className={`h-7 w-7 transition ${
                            active
                              ? 'fill-[#FDE6C4] text-[#FDE6C4]'
                              : 'text-zinc-600'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-xs font-bold text-[#FDE6C4]">
                    {rating}/5
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="rev-name"
                    className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Your Name *
                  </label>
                  <input
                    id="rev-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0C] px-3.5 py-2.5 text-base text-white placeholder:text-zinc-500 focus:border-[#E11D25] focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rev-bowl"
                    className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Bowl Ordered
                  </label>
                  <select
                    id="rev-bowl"
                    value={bowl}
                    onChange={(e) => setBowl(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0C] px-3.5 py-2.5 text-base text-white focus:border-[#E11D25] focus:outline-none sm:text-sm"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rev-comment"
                    className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Your Review *
                  </label>
                  <textarea
                    id="rev-comment"
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="How was the taste, portion size, and protein quality?"
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0C] px-3.5 py-2.5 text-base text-white placeholder:text-zinc-500 focus:border-[#E11D25] focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              {errorMsg && (
                <p role="alert" className="mt-3 text-xs font-medium text-[#E11D25]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#E11D25] px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#C8171E]"
              >
                <Send className="h-4 w-4" />
                <span>Submit Review</span>
              </button>

              {submittedReview && (
                <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-xs text-emerald-200">
                  <p className="font-semibold">
                    Thank you! Your review has been added.
                  </p>
                  <p className="mt-1 text-emerald-200/80">
                    Tap below to also send your review directly to our team on WhatsApp so we can feature it as a verified customer review:
                  </p>
                  <a
                    href={whatsappReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-bold text-black transition hover:bg-[#20BD5A]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Send Review on WhatsApp</span>
                  </a>
                </div>
              )}
            </form>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-7">
            {allReviews.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#141418]/60 p-8 text-center">
                <Star className="mb-3 h-8 w-8 text-[#FDE6C4]" />
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  Be the First to Review
                </h3>
                <p className="mt-2 max-w-md text-sm text-zinc-400">
                  We only publish real customer reviews—no bot or fake ratings. Submit your honest review on the left after trying our bowls.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {allReviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141418] p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${
                                star <= rev.rating
                                  ? 'fill-[#FDE6C4] text-[#FDE6C4]'
                                  : 'text-zinc-700'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] text-zinc-500">
                          {rev.date}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-200">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                      <div>
                        <span className="font-bold text-white">{rev.name}</span>
                        <span className="block text-[11px] text-[#FDE6C4]">
                          {rev.bowl}
                        </span>
                      </div>
                      {rev.verified && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
