import {useMemo, useState} from 'react';
import {Check, Pencil, Phone, RotateCcw, Search, MessageCircle} from 'lucide-react';
import {
  DietaryType,
  formatINR,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  RESTAURANT_IMAGES,
  RESTAURANT_INFO,
} from '../data/restaurantData';
import {useRestaurant} from '../components/EditableContext';
import {HeritageImage} from '../components/HeritageImage';

const DIETARY_FILTERS: Array<'All' | DietaryType> = ['All', 'Veg', 'Non-Veg', 'Seafood'];

export function MenuPage() {
  const {prices, updatePrice, resetPrices, notices, updateNotices, resetNotices} = useRestaurant();
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [dietary, setDietary] = useState<'All' | DietaryType>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [editMode, setEditMode] = useState(false);

  const filteredItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (dietary !== 'All' && item.dietary !== dietary) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, dietary, searchTerm]);

  const groupedByCategory = useMemo(() => {
    const groups: {category: MenuCategory; items: typeof filteredItems}[] = [];
    for (const cat of MENU_CATEGORIES) {
      const items = filteredItems.filter((item) => item.category === cat);
      if (items.length > 0) groups.push({category: cat, items});
    }
    return groups;
  }, [filteredItems]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD2C0] dark:border-[#2F2822]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#9E3A26] dark:text-[#D4AF63]">
            Antique Mardol Restaurant · Prices in INR (₹)
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
            Our Menu
          </h1>
          <p className="mt-3 text-base text-[#5A5147] dark:text-[#C4B8AA] leading-relaxed">
            Explore seven curated sections spanning coastal Goan plates, fresh catches, North Indian
            curries, tandoor skewers, and dum biryanis. All listed prices are clearly editable
            placeholders saved locally in your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setEditMode((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              editMode
                ? 'bg-[#9E3A26] hover:bg-[#7F2D1D] dark:bg-[#C85A42] dark:hover:bg-[#D96B52] text-[#FAF5EE]'
                : 'border border-[#9E3A26] dark:border-[#D4AF63] text-[#9E3A26] dark:text-[#D4AF63] hover:bg-[#9E3A26]/10 dark:hover:bg-[#D4AF63]/10'
            }`}
          >
            {editMode ? <Check className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
            {editMode ? 'Done Editing Prices' : 'Edit Prices & Notice'}
          </button>
          {editMode && (
            <button
              type="button"
              onClick={() => {
                resetPrices();
                resetNotices();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border border-[#C9B9A2] dark:border-[#423830] text-[#4C433B] dark:text-[#D8CCC0] hover:bg-[#EFE6D8] dark:hover:bg-[#27221E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Defaults
            </button>
          )}
        </div>
      </div>

      {/* Editable Split-Shift Notice */}
      <div className="mt-6 rounded-lg border border-[#DECBB0] dark:border-[#3A3027] bg-[#F2EAE0] dark:bg-[#1C1814] p-4 sm:p-5">
        {editMode ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="edit-lunch-notice"
                className="block text-xs font-semibold text-[#9E3A26] dark:text-[#D4AF63] mb-1.5"
              >
                Lunch Shift Notice (Editable)
              </label>
              <input
                id="edit-lunch-notice"
                type="text"
                value={notices.lunchNotice}
                onChange={(e) => updateNotices({lunchNotice: e.target.value})}
                className="w-full px-3 py-2 text-sm rounded-md border border-[#C9B9A2] dark:border-[#423830] bg-[#FFFDF9] dark:bg-[#25201B] text-[#1E1B18] dark:text-[#F4EEE5]"
              />
            </div>
            <div>
              <label
                htmlFor="edit-dinner-notice"
                className="block text-xs font-semibold text-[#9E3A26] dark:text-[#D4AF63] mb-1.5"
              >
                Dinner Shift Notice (Editable)
              </label>
              <input
                id="edit-dinner-notice"
                type="text"
                value={notices.dinnerNotice}
                onChange={(e) => updateNotices({dinnerNotice: e.target.value})}
                className="w-full px-3 py-2 text-sm rounded-md border border-[#C9B9A2] dark:border-[#423830] bg-[#FFFDF9] dark:bg-[#25201B] text-[#1E1B18] dark:text-[#F4EEE5]"
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
            <div className="space-y-1 text-[#4A4139] dark:text-[#D8CCC0]">
              <p>
                <span className="font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">Lunch: </span>
                {notices.lunchNotice}
              </p>
              <p>
                <span className="font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">Dinner: </span>
                {notices.dinnerNotice}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E3A26] dark:text-[#D4AF63] hover:underline whitespace-nowrap tabular-nums"
              >
                <Phone className="h-3.5 w-3.5" />
                {RESTAURANT_INFO.phoneDisplay}
              </a>
              <a
                href={RESTAURANT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E3A26] dark:text-[#D4AF63] hover:underline whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Daily catch inquiry
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-8 space-y-4">
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap gap-2"
        >
          {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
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

        {/* Dietary filter + search row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#F2EAE0] dark:bg-[#221D19] self-start">
            {DIETARY_FILTERS.map((d) => {
              const active = dietary === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDietary(d)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FFFDF9] dark:bg-[#332B25] text-[#1E1B18] dark:text-[#FAF5EE] shadow-sm'
                      : 'text-[#5A5147] dark:text-[#B8AA9B] hover:text-[#1E1B18] dark:hover:text-[#FAF5EE]'
                  }`}
                >
                  {d}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7B6E60] dark:text-[#A49585]" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search dishes or spices..."
              aria-label="Search menu items"
              className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-[#D4C5B0] dark:border-[#3A312A] bg-[#FFFDF9] dark:bg-[#1E1A17] text-[#1E1B18] dark:text-[#F4EEE5] placeholder:text-[#8A7D6E] dark:placeholder:text-[#8E8071]"
            />
          </div>
        </div>
      </div>

      {/* Category Feature Strip (Editorial Photography) */}
      {selectedCategory === 'All' && !searchTerm && dietary === 'All' && (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: 'Coastal Seafood',
              desc: 'Fresh rava-fried kingfish, masala prawns, and clay-pot curry.',
              img: RESTAURANT_IMAGES.seafood,
              cat: 'Seafood' as MenuCategory,
            },
            {
              title: 'Cafreal & Tandoor',
              desc: 'Char-grilled herb chicken, smoky tikka, and garlic naan.',
              img: RESTAURANT_IMAGES.cafreal,
              cat: 'Tandoor & Breads' as MenuCategory,
            },
            {
              title: 'Handi Biryanis & Mains',
              desc: 'Saffron basmati biryanis and velvety slow-simmered gravies.',
              img: RESTAURANT_IMAGES.biryani,
              cat: 'Rice & Biryanis' as MenuCategory,
            },
          ].map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={() => setSelectedCategory(card.cat)}
              className="group relative aspect-[16/10] w-full rounded-lg overflow-hidden text-left cursor-pointer border border-[#DFD2C0] dark:border-[#2F2822]"
            >
              <HeritageImage
                src={card.img}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#120F0D]/85 via-[#120F0D]/35 to-transparent"
              />
              <div className="relative z-10 h-full flex flex-col justify-end p-5">
                <p className="font-display text-xl font-semibold text-[#FAF5EE]">{card.title}</p>
                <p className="mt-1 text-xs text-[#E8DDD0]">{card.desc}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Menu Listings */}
      <div className="mt-12 space-y-12">
        {groupedByCategory.length === 0 ? (
          <div className="rounded-lg border border-[#DFD2C0] dark:border-[#2F2822] bg-[#FFFDF9] dark:bg-[#1E1A17] p-10 text-center">
            <p className="font-display text-xl text-[#1E1B18] dark:text-[#F4EEE5]">
              No dishes match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setDietary('All');
                setSearchTerm('');
              }}
              className="mt-4 px-4 py-2 text-sm font-semibold rounded-md bg-[#9E3A26] text-[#FAF5EE] cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          groupedByCategory.map((group) => (
            <section key={group.category} aria-label={group.category}>
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#D8CBB8] dark:border-[#342C25]">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                  {group.category}
                </h2>
                <span className="text-xs text-[#6B5F52] dark:text-[#B5A798] tabular-nums">
                  {group.items.length} items
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                {group.items.map((item) => {
                  const currentPrice = prices[item.id] ?? item.defaultPrice;
                  return (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between rounded-lg border border-[#E2D6C5] dark:border-[#2E2721] bg-[#FFFDF9] dark:bg-[#1E1A17] p-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="text-lg font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#6B5F52] dark:text-[#B5A798]">
                            {item.dietary}
                            {item.signature ? ' · House favorite' : ''}
                          </p>
                        </div>

                        <div className="shrink-0 text-right">
                          {editMode ? (
                            <label className="inline-flex items-center gap-1 text-sm font-semibold text-[#9E3A26] dark:text-[#D4AF63]">
                              <span>₹</span>
                              <input
                                type="number"
                                min={0}
                                step={5}
                                aria-label={`Price in rupees for ${item.name}`}
                                value={currentPrice}
                                onChange={(e) => updatePrice(item.id, Number(e.target.value))}
                                className="w-20 px-2 py-1 text-right rounded border border-[#C9B9A2] dark:border-[#4A3F33] bg-[#FAF5EE] dark:bg-[#27221E] text-[#1E1B18] dark:text-[#F4EEE5] tabular-nums"
                              />
                            </label>
                          ) : (
                            <p className="text-lg font-semibold text-[#9E3A26] dark:text-[#D4AF63] tabular-nums">
                              {formatINR(currentPrice)}
                            </p>
                          )}
                        </div>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5A5147] dark:text-[#C4B8AA]">
                        {item.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </div>

      <p className="mt-12 text-xs text-[#6B5F52] dark:text-[#A99C8E]">
        Note: Prices shown are editable placeholders in INR (₹) exclusive of applicable taxes.
        Seasonal seafood rates may vary based on the daily catch in Goa—please call{' '}
        <a
          href={RESTAURANT_INFO.phoneHref}
          className="underline text-[#9E3A26] dark:text-[#D4AF63] tabular-nums"
        >
          {RESTAURANT_INFO.phoneDisplay}
        </a>{' '}
        to confirm today’s specials.
      </p>
    </div>
  );
}
