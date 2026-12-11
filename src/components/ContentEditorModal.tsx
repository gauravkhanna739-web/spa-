import { useState } from 'react';
import { Plus, RotateCcw, Save, Trash2, X } from 'lucide-react';
import type {
  ServiceCategory,
  SpaContentState,
  SpaService,
} from '../data/spaContent';

interface ContentEditorModalProps {
  isOpen: boolean;
  content: SpaContentState;
  onClose: () => void;
  onSave: (updated: SpaContentState) => void;
  onReset: () => void;
}

type EditorTab = 'business' | 'services' | 'reviews';

const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Traditional Thai',
  'Oil & Relaxation',
  'Targeted Relief',
];

export function ContentEditorModal({
  isOpen,
  content,
  onClose,
  onSave,
  onReset,
}: ContentEditorModalProps) {
  const [draft, setDraft] = useState<SpaContentState>(content);
  const [activeTab, setActiveTab] = useState<EditorTab>('services');

  if (!isOpen) return null;

  const updateBusiness = (
    field: keyof SpaContentState['business'],
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      business: {
        ...prev.business,
        [field]: value,
        ...(field === 'phoneDisplay'
          ? { phoneHref: `tel:${value.replace(/\s+/g, '')}` }
          : {}),
      },
    }));
  };

  const updateService = (
    id: string,
    patch: Partial<SpaService>
  ) => {
    setDraft((prev) => ({
      ...prev,
      services: prev.services.map((s) =>
        s.id === id ? { ...s, ...patch } : s
      ),
    }));
  };

  const addNewService = () => {
    const nextNum = String(draft.services.length + 1).padStart(2, '0');
    const newService: SpaService = {
      id: `custom-${Date.now()}`,
      number: nextNum,
      name: 'Signature Herbal Compress',
      category: 'Traditional Thai',
      duration: '60 Mins',
      priceInr: '₹2,400',
      description:
        'Steamed Thai herbal poultices pressed gently along sore muscle groups to soothe tension and restore calm.',
      highlights: ['Warm herbal poultice', 'Deep muscle warmth', 'Aromatic steam'],
      illustrationKey: 'fullbody',
      featured: false,
    };
    setDraft((prev) => ({
      ...prev,
      services: [...prev.services, newService],
    }));
  };

  const removeService = (id: string) => {
    if (draft.services.length <= 1) return;
    setDraft((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id),
    }));
  };

  const updateReview = (
    id: string,
    field: 'author' | 'role' | 'service' | 'quote',
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) =>
        r.id === id ? { ...r, [field]: value } : r
      ),
    }));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edit Spa Content and Services"
      className="fixed inset-0 z-50 flex justify-end bg-[#0B0A08]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#15120E] border-l border-[#C9A45C]/30 h-full flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#C9A45C]/20">
          <div>
            <h2 className="font-display text-2xl text-[#F7F2E8]">
              Edit Spa Content &amp; Services
            </h2>
            <p className="text-xs text-[#A99E8D]">
              Updates apply immediately across the website and save locally in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="p-2 text-[#E2C585] hover:bg-[#C9A45C]/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Editor Tabs */}
        <div className="flex border-b border-[#C9A45C]/15 px-6 gap-2 bg-[#0B0A08]/50">
          {(
            [
              { id: 'services', label: `Services (${draft.services.length})` },
              { id: 'business', label: 'Business & Hero' },
              { id: 'reviews', label: `Reviews (${draft.reviews.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-xs font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-[#C9A45C] text-[#E2C585]'
                  : 'border-transparent text-[#A99E8D] hover:text-[#F7F2E8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'business' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[#E7DCCB] mb-1">
                  Business Name
                </label>
                <input
                  type="text"
                  value={draft.business.name}
                  onChange={(e) => updateBusiness('name', e.target.value)}
                  className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 px-3 py-2 text-sm text-[#F7F2E8]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#E7DCCB] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={draft.business.phoneDisplay}
                    onChange={(e) => updateBusiness('phoneDisplay', e.target.value)}
                    className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 px-3 py-2 text-sm text-[#F7F2E8] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#E7DCCB] mb-1">
                    WhatsApp Digits (Country Code + Number)
                  </label>
                  <input
                    type="text"
                    value={draft.business.whatsappDigits}
                    onChange={(e) => updateBusiness('whatsappDigits', e.target.value)}
                    className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 px-3 py-2 text-sm text-[#F7F2E8] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#E7DCCB] mb-1">
                    Opening Hours
                  </label>
                  <input
                    type="text"
                    value={draft.business.timing}
                    onChange={(e) => updateBusiness('timing', e.target.value)}
                    className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 px-3 py-2 text-sm text-[#F7F2E8]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#E7DCCB] mb-1">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={draft.business.heroHeadline}
                    onChange={(e) => updateBusiness('heroHeadline', e.target.value)}
                    className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 px-3 py-2 text-sm text-[#F7F2E8]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#E7DCCB] mb-1">
                  Address
                </label>
                <textarea
                  rows={2}
                  value={draft.business.address}
                  onChange={(e) => updateBusiness('address', e.target.value)}
                  className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 px-3 py-2 text-sm text-[#F7F2E8]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#E7DCCB] mb-1">
                  Hero Subheadline
                </label>
                <textarea
                  rows={2}
                  value={draft.business.heroSubheadline}
                  onChange={(e) => updateBusiness('heroSubheadline', e.target.value)}
                  className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 px-3 py-2 text-sm text-[#F7F2E8]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#E7DCCB] mb-1">
                  About Us — Lead Paragraph
                </label>
                <textarea
                  rows={3}
                  value={draft.business.aboutParagraph1}
                  onChange={(e) => updateBusiness('aboutParagraph1', e.target.value)}
                  className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 px-3 py-2 text-sm text-[#F7F2E8]"
                />
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#A99E8D]">
                  Edit ritual titles, durations, pricing, or descriptions.
                </p>
                <button
                  type="button"
                  onClick={addNewService}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C9A45C]/15 border border-[#C9A45C]/40 text-xs font-medium text-[#E2C585] hover:bg-[#C9A45C] hover:text-[#0B0A08] transition-colors whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Service
                </button>
              </div>

              {draft.services.map((svc) => (
                <div
                  key={svc.id}
                  className="border border-[#C9A45C]/20 bg-[#0B0A08] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#C9A45C] tabular-nums">
                      Ritual {svc.number}
                    </span>
                    {draft.services.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeService(svc.id)}
                        aria-label={`Delete ${svc.name}`}
                        className="text-xs text-[#A99E8D] hover:text-[#E29578] inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-[#A99E8D] mb-1">
                        Service Name
                      </label>
                      <input
                        type="text"
                        value={svc.name}
                        onChange={(e) =>
                          updateService(svc.id, { name: e.target.value })
                        }
                        className="w-full bg-[#15120E] border border-[#C9A45C]/20 px-2.5 py-1.5 text-sm text-[#F7F2E8]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#A99E8D] mb-1">
                        Category
                      </label>
                      <select
                        value={svc.category}
                        onChange={(e) =>
                          updateService(svc.id, {
                            category: e.target.value as ServiceCategory,
                          })
                        }
                        className="w-full bg-[#15120E] border border-[#C9A45C]/20 px-2.5 py-1.5 text-sm text-[#F7F2E8]"
                      >
                        {SERVICE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-[#A99E8D] mb-1">
                        Duration
                      </label>
                      <input
                        type="text"
                        value={svc.duration}
                        onChange={(e) =>
                          updateService(svc.id, { duration: e.target.value })
                        }
                        className="w-full bg-[#15120E] border border-[#C9A45C]/20 px-2.5 py-1.5 text-sm text-[#F7F2E8]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#A99E8D] mb-1">
                        Starting Price
                      </label>
                      <input
                        type="text"
                        value={svc.priceInr}
                        onChange={(e) =>
                          updateService(svc.id, { priceInr: e.target.value })
                        }
                        className="w-full bg-[#15120E] border border-[#C9A45C]/20 px-2.5 py-1.5 text-sm text-[#F7F2E8] tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-[#A99E8D] mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={svc.description}
                      onChange={(e) =>
                        updateService(svc.id, { description: e.target.value })
                      }
                      className="w-full bg-[#15120E] border border-[#C9A45C]/20 px-2.5 py-1.5 text-sm text-[#F7F2E8]"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {draft.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="border border-[#C9A45C]/20 bg-[#0B0A08] p-4 space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-[#A99E8D] mb-1">
                        Guest Name
                      </label>
                      <input
                        type="text"
                        value={rev.author}
                        onChange={(e) =>
                          updateReview(rev.id, 'author', e.target.value)
                        }
                        className="w-full bg-[#15120E] border border-[#C9A45C]/20 px-2.5 py-1.5 text-sm text-[#F7F2E8]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#A99E8D] mb-1">
                        Guest Context / Area
                      </label>
                      <input
                        type="text"
                        value={rev.role}
                        onChange={(e) =>
                          updateReview(rev.id, 'role', e.target.value)
                        }
                        className="w-full bg-[#15120E] border border-[#C9A45C]/20 px-2.5 py-1.5 text-sm text-[#F7F2E8]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#A99E8D] mb-1">
                      Review Quote
                    </label>
                    <textarea
                      rows={2}
                      value={rev.quote}
                      onChange={(e) =>
                        updateReview(rev.id, 'quote', e.target.value)
                      }
                      className="w-full bg-[#15120E] border border-[#C9A45C]/20 px-2.5 py-1.5 text-sm text-[#F7F2E8]"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-[#C9A45C]/20 bg-[#0B0A08]">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs text-[#A99E8D] hover:text-[#F7F2E8] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Defaults
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-[#E7DCCB] hover:text-[#F7F2E8] transition-colors whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onSave(draft);
                onClose();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A45C] text-[#0B0A08] text-xs font-semibold hover:bg-[#E2C585] transition-colors whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
