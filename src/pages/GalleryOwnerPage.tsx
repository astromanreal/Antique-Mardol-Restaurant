import React, {useEffect, useRef, useState} from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Pencil,
  RotateCcw,
  Trash2,
  Upload,
  User,
  X,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  GalleryCategory,
} from '../data/restaurantData';
import {useRestaurant} from '../components/EditableContext';
import {HeritageImage} from '../components/HeritageImage';

const GALLERY_FILTERS: Array<'All' | GalleryCategory> = [
  'All',
  'Dining',
  'Dishes',
  'Exterior',
  'Events',
];

export function GalleryOwnerPage() {
  const {owner, updateOwner, resetOwner} = useRestaurant();
  const [editingOwner, setEditingOwner] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      setUploadError('Please choose an image smaller than 2.5 MB for local preview.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateOwner({photoDataUrl: reader.result});
      }
    };
    reader.readAsDataURL(file);
  };

  const activeLightboxItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Owner Story Section */}
      <section aria-label="Owner story">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#DFD2C0] dark:border-[#2F2822]">
          <div>
            <p className="text-xs font-medium text-[#9E3A26] dark:text-[#D4AF63]">
              People &amp; Place · Editable placeholder details
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
              Gallery &amp; Owner Story
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setEditingOwner((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                editingOwner
                  ? 'bg-[#9E3A26] text-[#FAF5EE]'
                  : 'border border-[#9E3A26] dark:border-[#D4AF63] text-[#9E3A26] dark:text-[#D4AF63] hover:bg-[#9E3A26]/10 dark:hover:bg-[#D4AF63]/10'
              }`}
            >
              {editingOwner ? <Check className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
              {editingOwner ? 'Save Owner Details' : 'Edit Owner Details'}
            </button>
            {editingOwner && (
              <button
                type="button"
                onClick={resetOwner}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium rounded-md border border-[#C9B9A2] dark:border-[#423830] text-[#4C433B] dark:text-[#D8CCC0] cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Portrait Placeholder + Upload */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden border border-dashed border-[#C7B396] dark:border-[#4A3F33] bg-[#F2EAE0] dark:bg-[#201C18] flex flex-col items-center justify-center text-center p-6">
              {owner.photoDataUrl ? (
                <img
                  src={owner.photoDataUrl}
                  alt={owner.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <>
                  <div className="h-20 w-20 rounded-full border border-[#C7B396] dark:border-[#4A3F33] flex items-center justify-center text-[#9E3A26] dark:text-[#D4AF63] mb-4">
                    <User className="h-9 w-9" strokeWidth={1.5} />
                  </div>
                  <p className="font-display text-xl font-medium text-[#1E1B18] dark:text-[#F4EEE5]">
                    Owner Portrait Placeholder
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#6B5F52] dark:text-[#B5A798] max-w-[230px]">
                    Click below to preview the real owner or founder photograph directly across
                    Home and this page.
                  </p>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-md bg-[#F2EAE0] dark:bg-[#241F1B] hover:bg-[#E7DAC9] dark:hover:bg-[#302822] border border-[#D4C5B0] dark:border-[#3D342C] text-[#1E1B18] dark:text-[#F4EEE5] transition-colors cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                {owner.photoDataUrl ? 'Replace Photo' : 'Upload Owner Photo'}
              </button>
              {owner.photoDataUrl && (
                <button
                  type="button"
                  onClick={() => updateOwner({photoDataUrl: null})}
                  aria-label="Remove uploaded owner photo"
                  className="inline-flex items-center justify-center p-2 rounded-md border border-[#D4C5B0] dark:border-[#3D342C] text-[#9E3A26] dark:text-[#D4AF63] hover:bg-[#F2EAE0] dark:hover:bg-[#27221E] cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
            {uploadError && (
              <p className="text-xs text-[#9E3A26] dark:text-[#E58670]">{uploadError}</p>
            )}
          </div>

          {/* Story Content */}
          <div className="lg:col-span-8 flex flex-col justify-between rounded-lg border border-[#E2D6C5] dark:border-[#2E2721] bg-[#FFFDF9] dark:bg-[#1E1A17] p-6 sm:p-8">
            {editingOwner ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="owner-name"
                      className="block text-xs font-semibold text-[#9E3A26] dark:text-[#D4AF63] mb-1"
                    >
                      Owner / Founder Name
                    </label>
                    <input
                      id="owner-name"
                      type="text"
                      value={owner.name}
                      onChange={(e) => updateOwner({name: e.target.value})}
                      className="w-full px-3 py-2 text-sm rounded-md border border-[#C9B9A2] dark:border-[#423830] bg-[#FAF5EE] dark:bg-[#25201B] text-[#1E1B18] dark:text-[#F4EEE5]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="owner-since"
                      className="block text-xs font-semibold text-[#9E3A26] dark:text-[#D4AF63] mb-1"
                    >
                      Established / Tenure
                    </label>
                    <input
                      id="owner-since"
                      type="text"
                      value={owner.sinceYear}
                      onChange={(e) => updateOwner({sinceYear: e.target.value})}
                      className="w-full px-3 py-2 text-sm rounded-md border border-[#C9B9A2] dark:border-[#423830] bg-[#FAF5EE] dark:bg-[#25201B] text-[#1E1B18] dark:text-[#F4EEE5]"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="owner-role"
                    className="block text-xs font-semibold text-[#9E3A26] dark:text-[#D4AF63] mb-1"
                  >
                    Role / Title
                  </label>
                  <input
                    id="owner-role"
                    type="text"
                    value={owner.role}
                    onChange={(e) => updateOwner({role: e.target.value})}
                    className="w-full px-3 py-2 text-sm rounded-md border border-[#C9B9A2] dark:border-[#423830] bg-[#FAF5EE] dark:bg-[#25201B] text-[#1E1B18] dark:text-[#F4EEE5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="owner-welcome"
                    className="block text-xs font-semibold text-[#9E3A26] dark:text-[#D4AF63] mb-1"
                  >
                    Home Page Welcome Note
                  </label>
                  <textarea
                    id="owner-welcome"
                    rows={2}
                    value={owner.welcomeNote}
                    onChange={(e) => updateOwner({welcomeNote: e.target.value})}
                    className="w-full px-3 py-2 text-sm rounded-md border border-[#C9B9A2] dark:border-[#423830] bg-[#FAF5EE] dark:bg-[#25201B] text-[#1E1B18] dark:text-[#F4EEE5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="owner-story-1"
                    className="block text-xs font-semibold text-[#9E3A26] dark:text-[#D4AF63] mb-1"
                  >
                    Owner Story — Paragraph 1
                  </label>
                  <textarea
                    id="owner-story-1"
                    rows={3}
                    value={owner.storyParagraphs[0] || ''}
                    onChange={(e) =>
                      updateOwner({
                        storyParagraphs: [e.target.value, owner.storyParagraphs[1] || ''],
                      })
                    }
                    className="w-full px-3 py-2 text-sm rounded-md border border-[#C9B9A2] dark:border-[#423830] bg-[#FAF5EE] dark:bg-[#25201B] text-[#1E1B18] dark:text-[#F4EEE5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="owner-quote"
                    className="block text-xs font-semibold text-[#9E3A26] dark:text-[#D4AF63] mb-1"
                  >
                    Host Quote
                  </label>
                  <input
                    id="owner-quote"
                    type="text"
                    value={owner.quote}
                    onChange={(e) => updateOwner({quote: e.target.value})}
                    className="w-full px-3 py-2 text-sm rounded-md border border-[#C9B9A2] dark:border-[#423830] bg-[#FAF5EE] dark:bg-[#25201B] text-[#1E1B18] dark:text-[#F4EEE5]"
                  />
                </div>
              </div>
            ) : (
              <>
                <div>
                  <p className="text-xs font-medium text-[#9E3A26] dark:text-[#D4AF63]">
                    {owner.sinceYear}
                  </p>
                  <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                    {owner.name}
                  </h2>
                  <p className="mt-1 text-sm text-[#6B5F52] dark:text-[#B5A798]">{owner.role}</p>

                  <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4C433B] dark:text-[#CFC3B5]">
                    {owner.storyParagraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#EAE0D2] dark:border-[#312A24]">
                  <blockquote className="font-display italic text-lg sm:text-xl text-[#6A4A1C] dark:text-[#E1C58A]">
                    {owner.quote}
                  </blockquote>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <div className="heritage-rule my-16" />

      {/* Lightbox Photo Gallery */}
      <section aria-label="Restaurant photo gallery">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-[#9E3A26] dark:text-[#D4AF63]">
              Click any photo to enlarge
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
              Dining, Dishes, Exterior &amp; Events
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_FILTERS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                    active
                      ? 'bg-[#9E3A26] dark:bg-[#C85A42] text-[#FAF5EE]'
                      : 'bg-[#F2EAE0] dark:bg-[#221D19] text-[#4C433B] dark:text-[#D2C6B8] hover:bg-[#E7DAC9] dark:hover:bg-[#2C2520]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group flex flex-col h-full text-left rounded-lg overflow-hidden border border-[#E2D6C5] dark:border-[#2E2721] bg-[#FFFDF9] dark:bg-[#1E1A17] cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE6D8] dark:bg-[#27221E]">
                <HeritageImage
                  src={item.image}
                  alt={item.title}
                  objectPosition={item.objectPosition}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs text-[#9E3A26] dark:text-[#D4AF63] font-medium">
                    {item.category}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A5147] dark:text-[#C4B8AA]">
                    {item.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-[#0D0B09]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-lg overflow-hidden bg-[#1A1613] border border-[#362E27]"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#2F2721]">
              <div>
                <p className="text-xs text-[#D4AF63]">{activeLightboxItem.category}</p>
                <p className="font-display text-lg font-semibold text-[#FAF5EE]">
                  {activeLightboxItem.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-[#3F352C] text-[#FAF5EE] hover:bg-[#2A231E] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#120F0D]">
              <HeritageImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                objectPosition={activeLightboxItem.objectPosition}
                className="w-full h-full object-cover"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#141210]/75 hover:bg-[#141210] border border-[#FAF5EE]/25 text-[#FAF5EE] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#141210]/75 hover:bg-[#141210] border border-[#FAF5EE]/25 text-[#FAF5EE] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-[#CFC3B5]">
              <p>{activeLightboxItem.caption}</p>
              <span className="text-xs text-[#9E9183] tabular-nums shrink-0">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
