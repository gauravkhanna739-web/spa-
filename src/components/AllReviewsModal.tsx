import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, Star, X } from 'lucide-react';
import { ALL_GUEST_REVIEWS, type ReviewArea } from '../data/reviewsData';

interface AllReviewsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookFromReview: (serviceName: string, areaName: string) => void;
}

const AREA_FILTERS: Array<'All Areas' | ReviewArea> = [
  'All Areas',
  'Electronic City',
  'Majestic',
  'Koramangala',
  'Marathahalli',
  'Brookefield',
];

const SERVICE_FILTERS = [
  'All Services',
  'Thai Massage',
  'Aromatherapy',
  'Deep Tissue',
  'Foot Reflexology',
  'Swedish Massage',
  'Full Body Massage',
  'Head & Shoulder Massage',
] as const;

const PAGE_SIZE = 24;

export function AllReviewsModal({
  isOpen,
  onClose,
  onBookFromReview,
}: AllReviewsModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState<'All Areas' | ReviewArea>('All Areas');
  const [selectedService, setSelectedService] = useState<string>('All Services');
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_GUEST_REVIEWS.filter((rev) => {
      if (selectedArea !== 'All Areas' && rev.area !== selectedArea) return false;
      if (selectedService !== 'All Services' && rev.service !== selectedService) {
        return false;
      }
      if (!q) return true;
      return (
        rev.author.toLowerCase().includes(q) ||
        rev.role.toLowerCase().includes(q) ||
        rev.service.toLowerCase().includes(q) ||
        rev.area.toLowerCase().includes(q) ||
        rev.quote.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedArea, selectedService]);

  const ratingSummary = useMemo(() => {
    const total = ALL_GUEST_REVIEWS.length;
    const fiveStar = ALL_GUEST_REVIEWS.filter((r) => r.rating === 5).length;
    const fourStar = ALL_GUEST_REVIEWS.filter((r) => r.rating === 4).length;
    const avg = (
      ALL_GUEST_REVIEWS.reduce((acc, r) => acc + r.rating, 0) / total
    ).toFixed(1);
    return { total, fiveStar, fourStar, avg };
  }, []);

  const totalPages = Math.max(1, Math.ceil(filteredReviews.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const visibleReviews = useMemo(() => {
    if (showAll) return filteredReviews;
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredReviews.slice(start, start + PAGE_SIZE);
  }, [filteredReviews, safePage, showAll]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="All Guest Reviews"
      className="fixed inset-0 z-50 bg-[#0B0A08]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl h-[92vh] bg-[#F3ECE1] text-[#1A1713] border border-[#9E7B3B]/40 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-[#0B0A08] text-[#F7F2E8] px-6 py-5 border-b border-[#C9A45C]/25 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#C9A45C] font-medium">
              Google Verified Guest Archive
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-1">
              <h2 className="font-display text-2xl sm:text-3xl text-[#F7F2E8]">
                {ratingSummary.total} Written Guest Reviews
              </h2>
              <span className="text-xs text-[#E2C585] tabular-nums">
                {ratingSummary.avg} ★ Average ({ratingSummary.fiveStar} five-star ·{' '}
                {ratingSummary.fourStar} four-star)
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close all reviews"
            className="p-2 text-[#E2C585] hover:bg-[#C9A45C]/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-[#E7DCCB] border-b border-[#9E7B3B]/25 px-6 py-4 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-[#6E6558] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by treatment, locality, or guest experience..."
                className="w-full bg-[#FAF6EF] border border-[#9E7B3B]/30 pl-10 pr-3.5 py-2 text-sm text-[#1A1713] placeholder:text-[#6E6558] focus:outline-none focus:border-[#8C6B2D]"
              />
            </div>

            <div className="md:col-span-4">
              <select
                aria-label="Filter reviews by service"
                value={selectedService}
                onChange={(e) => {
                  setSelectedService(e.target.value);
                  setPage(1);
                }}
                className="w-full bg-[#FAF6EF] border border-[#9E7B3B]/30 px-3.5 py-2 text-sm text-[#1A1713] focus:outline-none focus:border-[#8C6B2D]"
              >
                {SERVICE_FILTERS.map((svc) => (
                  <option key={svc} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3">
              <span className="text-xs text-[#4A4236] tabular-nums">
                Showing {visibleReviews.length} of {filteredReviews.length}
              </span>
              {filteredReviews.length > PAGE_SIZE && (
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="px-3 py-1.5 bg-[#0B0A08] text-[#E2C585] text-xs font-medium hover:bg-[#1C1812] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {showAll ? 'Paginate (24)' : `Show All ${filteredReviews.length}`}
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {AREA_FILTERS.map((area) => (
              <button
                key={area}
                type="button"
                onClick={() => {
                  setSelectedArea(area);
                  setPage(1);
                }}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedArea === area
                    ? 'bg-[#0B0A08] text-[#E2C585]'
                    : 'bg-[#FAF6EF] text-[#3D362C] border border-[#9E7B3B]/25 hover:border-[#8C6B2D]'
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Reviews Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {visibleReviews.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-display text-2xl text-[#1A1713]">
                No reviews match your current filters
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedArea('All Areas');
                  setSelectedService('All Services');
                  setPage(1);
                }}
                className="px-4 py-2 bg-[#0B0A08] text-[#E2C585] text-xs font-medium cursor-pointer"
              >
                Reset Review Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-[#FAF6EF] border border-[#9E7B3B]/25 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-3.5 h-3.5 fill-[#C9A45C] text-[#9E7B3B]"
                          />
                        ))}
                      </div>
                      <span className="text-[11px] text-[#6E6558]">
                        {review.timeAgo}
                      </span>
                    </div>

                    <p className="text-sm text-[#2B251E] leading-relaxed">
                      “{review.quote}”
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#1A1713]/10 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-sm text-[#1A1713]">
                          {review.author}
                        </p>
                        <p className="text-xs text-[#5C5346]">{review.role}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#8C6B2D]">
                        {review.service} · {review.area}
                      </span>
                      <button
                        type="button"
                        onClick={() => onBookFromReview(review.service, review.area)}
                        className="inline-flex items-center gap-1 font-semibold text-[#1A1713] hover:text-[#8C6B2D] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Book
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Footer Pagination */}
        {!showAll && totalPages > 1 && (
          <div className="bg-[#E7DCCB] border-t border-[#9E7B3B]/25 px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#4A4236] tabular-nums">
              Page {safePage} of {totalPages} ({filteredReviews.length} reviews)
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 text-xs font-medium border border-[#9E7B3B]/35 text-[#1A1713] disabled:opacity-40 hover:bg-[#FAF6EF] cursor-pointer disabled:cursor-not-allowed"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`w-8 h-8 text-xs font-medium tabular-nums cursor-pointer ${
                    num === safePage
                      ? 'bg-[#0B0A08] text-[#E2C585]'
                      : 'border border-[#9E7B3B]/30 text-[#1A1713] hover:bg-[#FAF6EF]'
                  }`}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="px-3 py-1.5 text-xs font-medium border border-[#9E7B3B]/35 text-[#1A1713] disabled:opacity-40 hover:bg-[#FAF6EF] cursor-pointer disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
