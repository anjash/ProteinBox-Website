import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
  MapPin,
  Star,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

interface InstaPost {
  id: string;
  image: string;
  title: string;
  caption: string;
  permalink: string;
}

const FALLBACK_INSTAGRAM_POSTS: InstaPost[] = [
  {
    id: 'post-all-rounder',
    image: '/images/all-rounder-bowl.jpg',
    title: 'All Rounder Bowl',
    caption: '≈63g Protein · 100g Cooked Chicken, Soya Chunks & Boiled Egg',
    permalink: STORE_CONFIG.contact.instagramUrl,
  },
  {
    id: 'post-plant-power',
    image: '/images/plant-power-bowl.jpg',
    title: 'Plant Power Bowl',
    caption: '≈45g Protein · Paneer Cubes, Soya Chunks, Chickpeas & Fresh Salad',
    permalink: STORE_CONFIG.contact.instagramUrl,
  },
  {
    id: 'post-protein-max',
    image: '/images/protein-max-bowl.jpg',
    title: 'Protein Max Bowl',
    caption: '≈88g Protein · 250g Grilled Chicken & 2 Boiled Eggs',
    permalink: STORE_CONFIG.contact.instagramUrl,
  },
];

export function Hero() {
  const [posts, setPosts] = useState<InstaPost[]>(FALLBACK_INSTAGRAM_POSTS);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    const feedUrl = STORE_CONFIG.contact.instagramFeedUrl;
    if (!feedUrl) return;

    let cancelled = false;
    fetch(feedUrl)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        const rawList = Array.isArray(data)
          ? data
          : Array.isArray(data.posts)
            ? data.posts
            : Array.isArray(data.data)
              ? data.data
              : [];

        const mapped: InstaPost[] = rawList
          .filter(
            (item: Record<string, unknown>) =>
              typeof (item.mediaUrl || item.media_url) === 'string'
          )
          .map((item: Record<string, unknown>, idx: number) => ({
            id: String(item.id ?? `ig-${idx}`),
            image: String(
              (item.sizes as Record<string, { mediaUrl?: string }> | undefined)
                ?.medium?.mediaUrl ??
                item.mediaUrl ??
                item.media_url
            ),
            title: STORE_CONFIG.brand.instagramHandle,
            caption: String(item.caption ?? 'ProteinBox on Instagram'),
            permalink: String(item.permalink ?? STORE_CONFIG.contact.instagramUrl),
          }));

        if (mapped.length > 0) {
          setPosts(mapped);
          setActiveSlide(0);
        }
      })
      .catch(() => {
        // Keep fallback posts if live feed fails
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (isPaused || posts.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % posts.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, posts.length]);

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + posts.length) % posts.length);
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % posts.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
    setIsPaused(false);
  };

  const currentPost = posts[activeSlide] ?? posts[0];

  return (
    <section
      id="top"
      className="poster-slash-bg relative overflow-hidden border-b border-white/10 py-10 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <div className="min-w-0 lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#E11D25]/40 bg-[#E11D25]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FDE6C4]">
            <MapPin className="h-3.5 w-3.5 text-[#E11D25]" />
            <span>{STORE_CONFIG.brand.serviceArea}</span>
          </div>

          <div className="mb-5 flex items-center gap-4">
            <img
              src={STORE_CONFIG.brand.logoPath}
              alt="ProteinBox Logo"
              className="h-16 w-16 rounded-xl border border-white/15 object-cover shadow-lg shadow-[#E11D25]/10 sm:h-20 sm:w-20"
            />
            <div>
              <p className="font-display text-2xl font-bold uppercase tracking-wider text-white">
                {STORE_CONFIG.brand.name}
              </p>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E11D25]">
                {STORE_CONFIG.brand.tagline}
              </p>
            </div>
          </div>

          <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Fuel Your Goals.{' '}
            <span className="text-[#E11D25]">One Bowl at a Time.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {STORE_CONFIG.brand.heroSubheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#menu"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E11D25] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-[#E11D25]/25 transition hover:bg-[#C8171E] focus:outline-none focus:ring-2 focus:ring-[#E11D25] focus:ring-offset-2 focus:ring-offset-[#0A0A0C] sm:w-auto"
            >
              <span>Explore Our Bowls</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#subscriptions"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#16161A] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#FDE6C4] transition hover:border-[#FDE6C4]/40 hover:bg-[#1E1E24] sm:w-auto"
            >
              Subscription Plans
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-zinc-400">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#FDE6C4]">
              <Star className="h-4 w-4 fill-[#FDE6C4] text-[#FDE6C4]" />
              {STORE_CONFIG.brand.customerRating} Rating by Customers
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <CheckCircle2 className="h-4 w-4 text-[#E11D25]" />
              {STORE_CONFIG.brand.bowlsDelivered} Bowls Delivered
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#E11D25]" />
              Freshly Prepared Daily
            </span>
          </div>
        </div>

        {/* Right Side: Instagram Profile Posts Carousel */}
        <div className="min-w-0 lg:col-span-5">
          <div
            className="relative mx-auto max-w-md rounded-2xl border border-white/15 bg-[#141418]/90 p-4 shadow-2xl shadow-[#E11D25]/10 backdrop-blur-sm"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Profile Header */}
            <div className="mb-3 flex items-center justify-between gap-3 border-b border-white/10 pb-3">
              <a
                href={STORE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 items-center gap-2.5"
              >
                <img
                  src={STORE_CONFIG.brand.logoPath}
                  alt="ProteinBox Instagram profile"
                  className="h-9 w-9 shrink-0 rounded-full border border-[#E11D25]/60 object-cover"
                />
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-xs font-bold text-white">
                    {STORE_CONFIG.brand.instagramHandle}
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    Instagram Posts ({activeSlide + 1}/{posts.length})
                  </p>
                </div>
              </a>

              <a
                href={STORE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#E11D25] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-[#C8171E]"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Follow</span>
              </a>
            </div>

            {/* Swipeable Carousel Frame */}
            <div
              className="relative aspect-square touch-pan-y select-none overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0C] p-2"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <a
                href={currentPost.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full w-full"
                aria-label={`View ${currentPost.title} on Instagram`}
              >
                <img
                  src={currentPost.image}
                  alt={currentPost.title}
                  draggable={false}
                  className="h-full w-full object-contain object-center transition duration-500"
                />
              </a>

              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous Instagram post"
                className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/80 p-2.5 text-white transition active:scale-95 hover:border-[#E11D25] hover:bg-[#E11D25]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next Instagram post"
                className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/80 p-2.5 text-white transition active:scale-95 hover:border-[#E11D25] hover:bg-[#E11D25]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Caption & Dots */}
            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-white">
                  {currentPost.title}
                </p>
                <p className="truncate text-[11px] text-zinc-400">
                  {currentPost.caption}
                </p>
              </div>

              <div
                className="flex shrink-0 items-center gap-1.5"
                role="tablist"
                aria-label="Instagram post slides"
              >
                {posts.map((post, index) => (
                  <button
                    key={post.id}
                    type="button"
                    role="tab"
                    aria-selected={index === activeSlide}
                    aria-label={`Show ${post.title}`}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      index === activeSlide
                        ? 'w-5 bg-[#E11D25]'
                        : 'w-2.5 bg-zinc-600 hover:bg-zinc-400'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Follow on Instagram Footer Link */}
            <a
              href={STORE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0A0A0C] py-2.5 text-xs font-bold uppercase tracking-wider text-[#FDE6C4] transition hover:border-[#E11D25] hover:text-white"
            >
              <Instagram className="h-4 w-4 text-[#E11D25]" />
              <span>Follow on Instagram</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-75" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
