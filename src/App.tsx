import { useEffect, useMemo, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  Clock,
  Expand,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Star,
  X,
} from 'lucide-react';
import {
  DEFAULT_SPA_CONTENT,
  SPA_IMAGES,
  type ServiceCategory,
} from './data/spaContent';
import { ALL_GUEST_REVIEWS } from './data/reviewsData';
import { ResilientImage } from './components/ResilientImage';
import { RitualArtwork } from './components/RitualArtwork';
import { GalleryLightbox } from './components/GalleryLightbox';
import { BookingSection } from './components/BookingSection';
import { AllReviewsModal } from './components/AllReviewsModal';

type CategoryFilter = 'All Treatments' | ServiceCategory;

const FILTER_TABS: CategoryFilter[] = [
  'All Treatments',
  'Traditional Thai',
  'Oil & Relaxation',
  'Targeted Relief',
];

export default function App() {
  const content = DEFAULT_SPA_CONTENT;
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All Treatments');
  const [selectedServiceName, setSelectedServiceName] = useState<string>(
    () => content.services[0]?.name ?? 'Thai Massage'
  );
  const [selectedLocationName, setSelectedLocationName] = useState<string>(
    () => content.locations[0]?.name ?? 'Electronic City'
  );
  const [activeLocationId, setActiveLocationId] = useState<string>(
    () => content.locations[0]?.id ?? 'electronic-city'
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [allReviewsOpen, setAllReviewsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const filteredServices = useMemo(() => {
    if (activeFilter === 'All Treatments') return content.services;
    return content.services.filter((s) => s.category === activeFilter);
  }, [content.services, activeFilter]);

  const activeLocation = useMemo(
    () =>
      content.locations.find((loc) => loc.id === activeLocationId) ??
      content.locations[0],
    [content.locations, activeLocationId]
  );

  const handleBookService = (serviceName: string) => {
    setSelectedServiceName(serviceName);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookFromLocation = (locationName: string, defaultRitual?: string) => {
    setSelectedLocationName(locationName);
    if (defaultRitual) {
      setSelectedServiceName(defaultRitual);
    }
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const floatingWhatsAppUrl = `https://wa.me/${content.business.whatsappDigits}?text=${encodeURIComponent(
    `Hello ${content.business.name}, I would like to book a massage session.`
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0A08] text-[#F7F2E8] flex flex-col">
        {/* Quota Exceeded Banner (only rendered when triggered by GMP) */}
        {quotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        {/* Strict 3-Zone Top Navigation Header */}
        <header className="sticky top-0 z-40 h-14 md:h-16 bg-[#0B0A08]/92 backdrop-blur-md border-b border-[#C9A45C]/15">
          <div className="max-w-7xl mx-auto h-full px-6 lg:px-10 flex items-center justify-between gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#hero"
              className="font-display text-lg sm:text-xl font-semibold tracking-wide text-[#E2C585] whitespace-nowrap shrink-0 truncate max-w-[230px] sm:max-w-none"
            >
              {content.business.shortName}
            </a>

            {/* Zone 2: 5 Concise Single-Line Nav Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-7 text-xs tracking-[0.14em] uppercase text-[#E7DCCB]/85"
            >
              <a
                href="#about"
                className="hover:text-[#E2C585] transition-colors whitespace-nowrap shrink-0"
              >
                About
              </a>
              <a
                href="#services"
                className="hover:text-[#E2C585] transition-colors whitespace-nowrap shrink-0"
              >
                Services
              </a>
              <a
                href="#gallery"
                className="hover:text-[#E2C585] transition-colors whitespace-nowrap shrink-0"
              >
                Gallery
              </a>
              <a
                href="#reviews"
                className="hover:text-[#E2C585] transition-colors whitespace-nowrap shrink-0"
              >
                Reviews
              </a>
              <a
                href="#service-locations"
                className="hover:text-[#E2C585] transition-colors whitespace-nowrap shrink-0"
              >
                Locations
              </a>
            </nav>

            {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#booking"
                className="px-4 py-2 bg-[#C9A45C] text-[#0B0A08] text-xs font-semibold tracking-wide hover:bg-[#E2C585] transition-colors whitespace-nowrap shrink-0"
              >
                Book Session
              </a>

              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden p-2 text-[#E2C585] hover:bg-[#C9A45C]/10 transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <nav
              aria-label="Mobile Navigation"
              className="md:hidden bg-[#0B0A08] border-b border-[#C9A45C]/20 px-6 py-4 flex flex-col gap-3 text-sm text-[#E7DCCB]"
            >
              {[
                { href: '#about', label: 'About Us' },
                { href: '#services', label: 'Our Services' },
                { href: '#gallery', label: 'Gallery' },
                { href: '#reviews', label: 'Guest Reviews' },
                { href: '#service-locations', label: 'Bengaluru Locations' },
                { href: '#location', label: 'Map & Contact' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 hover:text-[#E2C585] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={content.business.phoneHref}
                className="pt-2 border-t border-[#C9A45C]/15 text-[#C9A45C] font-medium inline-flex items-center gap-2 tabular-nums"
              >
                <Phone className="w-4 h-4" />
                {content.business.phoneDisplay}
              </a>
            </nav>
          )}
        </header>

        <main className="flex-1">
          {/* 1. HERO SECTION */}
          <section
            id="hero"
            className="relative min-h-[88vh] flex flex-col justify-between overflow-hidden bg-[#0B0A08]"
          >
            {/* Full-Bleed Spa Sanctuary Backdrop */}
            <div className="absolute inset-0">
              <ResilientImage
                src={SPA_IMAGES.hero}
                alt="Luxury candlelit Thai massage suite at Electronic City Thai Massage Spa, Bengaluru"
                title={content.business.name}
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
              {/* Measured Contrast Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0B0A08]/95 via-[#0B0A08]/75 to-[#0B0A08]/35"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0A08] via-transparent to-[#0B0A08]/50"
              />
            </div>

            {/* Hero Foreground Copy */}
            <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 pt-20 pb-14 md:pt-28 md:pb-20 flex-1 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-[0.18em] text-[#E2C585] mb-5">
                  <span>Electronic City Phase 1, Bengaluru</span>
                  <span aria-hidden="true" className="text-[#C9A45C]/50">
                    ·
                  </span>
                  <span>{content.business.timing}</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-semibold text-[#F7F2E8] leading-[1.06] tracking-tight text-balance">
                  {content.business.heroHeadline}
                </h1>

                <p className="mt-6 text-base sm:text-lg text-[#E7DCCB]/90 leading-relaxed max-w-xl">
                  {content.business.heroSubheadline}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#booking"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#C9A45C] text-[#0B0A08] text-sm font-semibold tracking-wide hover:bg-[#E2C585] transition-colors whitespace-nowrap"
                  >
                    Book Now
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href={content.business.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#0B0A08]/60 backdrop-blur-sm border border-[#C9A45C]/55 text-[#F7F2E8] text-sm font-medium tracking-wide hover:bg-[#C9A45C]/15 hover:border-[#E2C585] transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C9A45C] shrink-0" />
                    Call Now · {content.business.phoneDisplay}
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Full-Width 4-Column Sanctuary Strip Below Hero */}
            <div className="relative z-10 border-t border-[#C9A45C]/20 bg-[#0B0A08]/80 backdrop-blur-sm">
              <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="border-r border-[#C9A45C]/15 pr-4 last:border-r-0">
                  <p className="font-display text-2xl text-[#E2C585] tabular-nums">
                    24 Hours
                  </p>
                  <p className="text-xs text-[#A99E8D] mt-0.5">
                    Open Day &amp; Night, All Week
                  </p>
                </div>
                <div className="lg:border-r border-[#C9A45C]/15 pr-4">
                  <p className="font-display text-2xl text-[#E2C585] tabular-nums">
                    {content.services.length} Rituals
                  </p>
                  <p className="text-xs text-[#A99E8D] mt-0.5">
                    Thai, Swedish &amp; Holistic Care
                  </p>
                </div>
                <div className="border-r border-[#C9A45C]/15 pr-4">
                  <p className="font-display text-2xl text-[#E2C585]">
                    Private Suites
                  </p>
                  <p className="text-xs text-[#A99E8D] mt-0.5">
                    Fresh Linen &amp; Organic Oils
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl text-[#E2C585] tabular-nums">
                    {content.business.googleRating} ★ Google
                  </p>
                  <p className="text-xs text-[#A99E8D] mt-0.5">
                    {content.business.googleReviewCount}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. ABOUT US SECTION (WARM BEIGE CANVAS) */}
          <section
            id="about"
            className="bg-[#F3ECE1] text-[#1A1713] py-20 md:py-28 border-t border-[#C9A45C]/20"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
                {/* Left: Luxury Spa Interior Photo */}
                <div className="lg:col-span-5">
                  <div className="relative h-full min-h-[340px] border border-[#9E7B3B]/30 p-2 bg-[#E7DCCB]">
                    <ResilientImage
                      src={SPA_IMAGES.spaLounge}
                      alt="Herbal tea relaxation lounge at Electronic City Thai Massage Spa"
                      title="Sanctuary Relaxation Lounge"
                      className="w-full h-full object-cover lg:min-h-[460px]"
                    />
                  </div>
                </div>

                {/* Right: Editorial Story */}
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <p className="text-xs tracking-[0.22em] text-[#8C6B2D] font-semibold mb-3">
                    About Our Sanctuary
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1A1713] leading-[1.12] text-balance">
                    {content.business.aboutHeading}
                  </h2>

                  <p className="mt-6 text-base text-[#3D362C] leading-relaxed">
                    {content.business.aboutParagraph1}
                  </p>
                  <p className="mt-4 text-base text-[#3D362C] leading-relaxed">
                    {content.business.aboutParagraph2}
                  </p>

                  {/* 3 Clean Hairline Pillars */}
                  <div className="mt-10 pt-8 border-t border-[#1A1713]/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <p className="text-xs font-semibold text-[#8C6B2D] tabular-nums">
                        01. Authentic Craft
                      </p>
                      <p className="text-sm text-[#3D362C] mt-1.5 leading-relaxed">
                        Therapists trained in traditional Wat Pho stretching and myofascial release.
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#8C6B2D] tabular-nums">
                        02. Pure Botanicals
                      </p>
                      <p className="text-sm text-[#3D362C] mt-1.5 leading-relaxed">
                        Cold-pressed lemongrass, jasmine, and warm sweet almond carrier oils.
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#8C6B2D] tabular-nums">
                        03. Zero Rush, 24/7
                      </p>
                      <p className="text-sm text-[#3D362C] mt-1.5 leading-relaxed">
                        Quiet candlelit suites available whenever your schedule allows rest.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. OUR SERVICES SECTION (DEEP OBSIDIAN CANVAS) */}
          <section
            id="services"
            className="bg-[#0B0A08] text-[#F7F2E8] py-20 md:py-28 border-t border-[#C9A45C]/15"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
              <div className="mb-10">
                <div className="max-w-2xl">
                  <p className="text-xs tracking-[0.22em] text-[#C9A45C] font-medium mb-3">
                    Curated Wellness Menu
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#F7F2E8] leading-[1.12] text-balance">
                    Our Signature Massage &amp; Spa Services
                  </h2>
                  <p className="text-[#A99E8D] text-base mt-4 leading-relaxed">
                    Each treatment begins with a brief consultation and warm herbal welcome, tailored precisely to your preferred pressure and focus areas.
                  </p>
                </div>
              </div>

              {/* Interactive Category Filter Controls */}
              <div
                role="tablist"
                aria-label="Filter treatments by category"
                className="flex flex-wrap items-center gap-2 border-b border-[#C9A45C]/15 pb-6 mb-10"
              >
                {FILTER_TABS.map((tab) => (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={activeFilter === tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeFilter === tab
                        ? 'bg-[#C9A45C] text-[#0B0A08]'
                        : 'bg-[#15120E] text-[#E7DCCB] border border-[#C9A45C]/20 hover:border-[#C9A45C]/50'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Photo-Backed Marquee Treatments + Bespoke Illustrated Rituals */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredServices.map((service) => {
                  const isWideFeatured =
                    activeFilter === 'All Treatments' &&
                    service.id === 'thai-massage';

                  return (
                    <article
                      key={service.id}
                      className={`group bg-[#15120E] border border-[#C9A45C]/20 hover:border-[#C9A45C]/55 transition-colors flex flex-col justify-between ${
                        isWideFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                      }`}
                    >
                      <div>
                        {/* Visual Top: Bespoke Photo OR Custom Gold SVG Artwork */}
                        {service.imageUrl ? (
                          <div
                            className={`relative overflow-hidden border-b border-[#C9A45C]/15 ${
                              isWideFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                            }`}
                          >
                            <ResilientImage
                              src={service.imageUrl}
                              alt={`${service.name} suite at Electronic City Thai Massage Spa`}
                              title={service.name}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-[#15120E]/80 via-transparent to-transparent"
                            />
                          </div>
                        ) : (
                          <RitualArtwork
                            variant={service.illustrationKey ?? 'swedish'}
                          />
                        )}

                        <div className="p-6">
                          {/* Unboxed Metadata Line (Zero-Pill Policy) */}
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C9A45C] mb-2.5">
                            <span className="tabular-nums font-medium">
                              {service.number}. {service.category}
                            </span>
                            <span className="tabular-nums text-[#E7DCCB]">
                              {service.duration} · {service.priceInr}
                            </span>
                          </div>

                          <h3 className="font-display text-2xl sm:text-3xl text-[#F7F2E8] leading-snug">
                            {service.name}
                          </h3>

                          <p className="mt-3 text-sm text-[#A99E8D] leading-relaxed">
                            {service.description}
                          </p>

                          {service.highlights.length > 0 && (
                            <p className="mt-4 pt-4 border-t border-[#C9A45C]/10 text-xs text-[#E7DCCB]/80">
                              {service.highlights.join('  ·  ')}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-1">
                        <button
                          type="button"
                          onClick={() => handleBookService(service.name)}
                          className="w-full inline-flex items-center justify-between px-4 py-2.5 bg-[#0B0A08] border border-[#C9A45C]/35 text-xs font-semibold text-[#E2C585] hover:bg-[#C9A45C] hover:text-[#0B0A08] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>Book {service.name}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 4. GALLERY SECTION (WARM CHARCOAL CANVAS) */}
          <section
            id="gallery"
            className="bg-[#15120E] text-[#F7F2E8] py-20 md:py-28 border-t border-[#C9A45C]/15"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <p className="text-xs tracking-[0.22em] text-[#C9A45C] font-medium mb-3">
                    Inside The Sanctuary
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#F7F2E8] leading-[1.12] text-balance">
                    Suites Designed for Deep Stillness
                  </h2>
                </div>
                <p className="text-sm text-[#A99E8D] max-w-sm">
                  Select any photograph to inspect our treatment suites, warm brass foot lounge, and botanical apothecary in detail.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {content.gallery.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className={`group relative overflow-hidden border border-[#C9A45C]/20 bg-[#0B0A08] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A45C] ${
                      item.aspect === 'wide' ? 'lg:col-span-2 aspect-[16/10]' : 'aspect-[4/3] lg:aspect-auto lg:min-h-[260px]'
                    }`}
                  >
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.title}
                      title={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B0A08]/90 via-[#0B0A08]/25 to-transparent"
                    />
                    <div className="absolute top-3.5 right-3.5 w-9 h-9 flex items-center justify-center bg-[#0B0A08]/75 border border-[#C9A45C]/35 text-[#E2C585] opacity-80 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-4 h-4" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="font-display text-xl text-[#F7F2E8]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#E7DCCB]/80 mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 5. CUSTOMER REVIEWS SECTION (WARM BEIGE GOOGLE-STYLE SHOWCASE) */}
          <section
            id="reviews"
            className="bg-[#F3ECE1] text-[#1A1713] py-20 md:py-28 border-t border-[#C9A45C]/20"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
              {/* Google Rating Summary Header */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#1A1713]/15 mb-12">
                <div className="max-w-2xl">
                  <p className="text-xs tracking-[0.22em] text-[#8C6B2D] font-semibold mb-3">
                    Guest Experiences
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1A1713] leading-[1.12] text-balance">
                    Trusted Across Electronic City &amp; Bengaluru
                  </h2>
                </div>

                {/* Google Rating Scorecard */}
                <div className="flex items-center gap-5 bg-[#E7DCCB] border border-[#9E7B3B]/30 px-6 py-4">
                  <div className="flex items-center justify-center w-11 h-11 bg-[#F3ECE1] border border-[#1A1713]/10">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-6 h-6"
                      aria-hidden="true"
                    >
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.03v3.14C3.04 21.17 7.19 24 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.03C.37 7.5 0 8.99 0 10.68s.37 3.18 1.03 4.5l4-1.14z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.19 0 3.04 2.83 1.03 7.02l4 3.14c.98-2.94 3.73-5.41 6.97-5.41z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-3xl font-bold text-[#1A1713] tabular-nums">
                        {content.business.googleRating}
                      </span>
                      <div className="flex items-center gap-0.5 text-[#9E7B3B]">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className="w-4 h-4 fill-[#C9A45C] text-[#9E7B3B]"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-[#4A4236] mt-0.5">
                      {content.business.googleReviewCount} · Verified Guests
                    </p>
                  </div>
                </div>
              </div>

              {/* 4-Card Review Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {content.reviews.map((review) => (
                  <article
                    key={review.id}
                    className="bg-[#FAF6EF] border border-[#9E7B3B]/25 p-6 sm:p-8 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <div
                          className="flex items-center gap-1"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-[#C9A45C] text-[#9E7B3B]"
                            />
                          ))}
                        </div>
                        <span className="text-xs text-[#6E6558]">
                          {review.timeAgo}
                        </span>
                      </div>

                      <p className="text-base text-[#2B251E] leading-relaxed">
                        “{review.quote}”
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#1A1713]/10 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-sm text-[#1A1713]">
                          {review.author}
                        </p>
                        <p className="text-xs text-[#5C5346]">{review.role}</p>
                      </div>
                      <span className="text-xs font-medium text-[#8C6B2D]">
                        {review.service}
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              {/* Separate Button to Open All 108+ Written Guest Reviews */}
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[#1A1713]/15">
                <p className="text-sm text-[#4A4236]">
                  Explore verified experiences across all seven therapies and five Bengaluru service areas.
                </p>
                <button
                  type="button"
                  onClick={() => setAllReviewsOpen(true)}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#0B0A08] text-[#E2C585] border border-[#9E7B3B]/40 text-sm font-semibold tracking-wide hover:bg-[#1C1812] hover:text-[#F7F2E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
                >
                  <span>Read All {ALL_GUEST_REVIEWS.length}+ Guest Reviews</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </section>

          {/* 6. BENGALURU SERVICE LOCATIONS (WARM CHARCOAL CANVAS) */}
          <section
            id="service-locations"
            className="bg-[#15120E] text-[#F7F2E8] py-20 md:py-28 border-t border-[#C9A45C]/15"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <p className="text-xs tracking-[0.22em] text-[#C9A45C] font-medium mb-3">
                    Bengaluru Service Coverage
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#F7F2E8] leading-[1.12] text-balance">
                    Serving Electronic City, Majestic, Koramangala, Marathahalli &amp; Brookefield
                  </h2>
                </div>
                <p className="text-sm text-[#A99E8D] max-w-md leading-relaxed">
                  Whether you are visiting our Electronic City Phase 1 sanctuary or reserving a 24-hour session from across Bengaluru, select your neighborhood below for tailored scheduling.
                </p>
              </div>

              {/* Interactive Neighborhood Selector */}
              <div
                role="tablist"
                aria-label="Bengaluru Service Locations"
                className="flex flex-wrap items-center gap-2 border-b border-[#C9A45C]/15 pb-6 mb-10"
              >
                {content.locations.map((loc) => (
                  <button
                    key={loc.id}
                    role="tab"
                    type="button"
                    aria-selected={activeLocation.id === loc.id}
                    onClick={() => setActiveLocationId(loc.id)}
                    className={`px-5 py-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeLocation.id === loc.id
                        ? 'bg-[#C9A45C] text-[#0B0A08]'
                        : 'bg-[#0B0A08] text-[#E7DCCB] border border-[#C9A45C]/25 hover:border-[#C9A45C]/60'
                    }`}
                  >
                    {loc.name}
                  </button>
                ))}
              </div>

              {/* Active Location Spotlight */}
              <div className="bg-[#0B0A08] border border-[#C9A45C]/25 p-6 sm:p-10 mb-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#C9A45C]">
                      <span className="tabular-nums font-semibold">
                        {activeLocation.number}. {activeLocation.zone}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-medium text-[#E2C585]">
                        PIN {activeLocation.pinCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#E7DCCB]">{activeLocation.availability}</span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl text-[#F7F2E8]">
                      Thai &amp; Holistic Spa Services — {activeLocation.name} ({activeLocation.pinCode})
                    </h3>

                    <p className="text-base text-[#A99E8D] leading-relaxed max-w-2xl">
                      {activeLocation.description}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#E7DCCB]/85">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" />
                        {activeLocation.landmarks}
                      </span>
                    </div>

                    <p className="text-xs text-[#C9A45C] pt-1">
                      Popular in {activeLocation.name}:{' '}
                      <span className="text-[#E7DCCB]">
                        {activeLocation.popularRituals.join('  ·  ')}
                      </span>
                    </p>
                  </div>

                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        handleBookFromLocation(
                          activeLocation.name,
                          activeLocation.popularRituals[0]
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C9A45C] text-[#0B0A08] text-sm font-semibold hover:bg-[#E2C585] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Book from {activeLocation.name}
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                    <a
                      href={content.business.phoneHref}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#C9A45C]/40 text-[#E2C585] text-sm font-medium hover:bg-[#C9A45C]/10 transition-colors whitespace-nowrap tabular-nums"
                    >
                      <Phone className="w-4 h-4 shrink-0" />
                      Call {content.business.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* All 5 Bengaluru Localities Overview Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {content.locations.map((loc) => {
                  const isSelected = loc.id === activeLocation.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => {
                        setActiveLocationId(loc.id);
                        handleBookFromLocation(loc.name, loc.popularRituals[0]);
                      }}
                      className={`text-left p-5 border transition-colors flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-[#1C1812] border-[#C9A45C]'
                          : 'bg-[#0B0A08] border-[#C9A45C]/20 hover:border-[#C9A45C]/55'
                      }`}
                    >
                      <div>
                        <p className="text-xs text-[#C9A45C] tabular-nums">
                          {loc.number}. PIN {loc.pinCode}
                        </p>
                        <h4 className="font-display text-2xl text-[#F7F2E8] mt-1">
                          {loc.name}
                        </h4>
                        <p className="text-xs text-[#A99E8D] mt-2 leading-relaxed">
                          {loc.landmarks}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#E2C585]">
                        Reserve now
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 7. CONTACT, BOOKING & GOOGLE MAPS */}
          <BookingSection
            business={content.business}
            services={content.services}
            locations={content.locations}
            selectedServiceName={selectedServiceName}
            onSelectServiceName={setSelectedServiceName}
            selectedLocationName={selectedLocationName}
            onSelectLocationName={setSelectedLocationName}
          />
        </main>

        {/* QUIET LUXURY FOOTER */}
        <footer className="bg-[#080705] border-t border-[#C9A45C]/15 text-[#A99E8D]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#C9A45C]/15">
              <div className="md:col-span-5 space-y-3">
                <p className="font-display text-2xl text-[#E2C585]">
                  {content.business.name}
                </p>
                <p className="text-sm leading-relaxed max-w-md">
                  Five-star authentic Thai massage, aromatherapy, deep tissue, and reflexology sanctuary serving Electronic City Phase 1 and Bengaluru round the clock.
                </p>
              </div>

              <div className="md:col-span-4 space-y-2.5 text-sm">
                <p className="text-xs tracking-[0.18em] text-[#C9A45C] font-medium mb-2">
                  Location &amp; Hours
                </p>
                <p className="flex items-start gap-2 leading-relaxed text-[#E7DCCB]">
                  <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                  <span>{content.business.address}</span>
                </p>
                <p className="flex items-center gap-2 text-[#E7DCCB]">
                  <Clock className="w-4 h-4 text-[#C9A45C] shrink-0" />
                  <span>{content.business.timing}</span>
                </p>
                <a
                  href={content.business.phoneHref}
                  className="inline-flex items-center gap-2 text-[#E2C585] hover:text-[#F7F2E8] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{content.business.phoneDisplay}</span>
                </a>
              </div>

              <div className="md:col-span-3 space-y-2 text-sm">
                <p className="text-xs tracking-[0.18em] text-[#C9A45C] font-medium mb-2">
                  Navigation
                </p>
                <ul className="space-y-2">
                  <li>
                    <a href="#about" className="hover:text-[#E2C585] transition-colors">
                      About Sanctuary
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-[#E2C585] transition-colors">
                      Massage Services
                    </a>
                  </li>
                  <li>
                    <a href="#gallery" className="hover:text-[#E2C585] transition-colors">
                      Suite Gallery
                    </a>
                  </li>
                  <li>
                    <a href="#service-locations" className="hover:text-[#E2C585] transition-colors">
                      Bengaluru Locations
                    </a>
                  </li>
                  <li>
                    <a href="#booking" className="hover:text-[#E2C585] transition-colors">
                      Book Appointment
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <p>
                © {new Date().getFullYear()} {content.business.name}. All rights reserved.
              </p>
              <p className="tabular-nums">
                Electronic City (560100) · Majestic (560009) · Koramangala (560034) · Marathahalli (560037) · Brookefield (560037)
              </p>
            </div>
          </div>
        </footer>

        {/* Floating WhatsApp Concierge Button (Strictly <=15% Mobile Sticky Cap) */}
        <a
          href={floatingWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat and book on WhatsApp"
          title="Book via WhatsApp"
          className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#C9A45C] text-[#0B0A08] border border-[#0B0A08]/20 shadow-lg flex items-center justify-center hover:bg-[#E2C585] hover:scale-105 transition-all focus-visible:outline-2 focus-visible:outline-[#E2C585]"
        >
          <MessageCircle className="w-6 h-6" />
        </a>

        {/* Gallery Zoom Lightbox */}
        <GalleryLightbox
          items={content.gallery}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onSelectIndex={setLightboxIndex}
        />

        {/* 108+ Written Guest Reviews Modal */}
        <AllReviewsModal
          isOpen={allReviewsOpen}
          onClose={() => setAllReviewsOpen(false)}
          onBookFromReview={(serviceName, areaName) => {
            setAllReviewsOpen(false);
            setSelectedServiceName(serviceName);
            setSelectedLocationName(areaName);
            const el = document.getElementById('booking');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        />
      </div>
    </MotionConfig>
  );
}
