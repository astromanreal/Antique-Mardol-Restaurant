import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  User,
} from 'lucide-react';
import {
  formatINR,
  MENU_ITEMS,
  PageId,
  RESTAURANT_IMAGES,
  RESTAURANT_INFO,
  SAMPLE_REVIEWS,
  SPLIT_HOURS,
} from '../data/restaurantData';
import {useRestaurant} from '../components/EditableContext';
import {HeritageImage} from '../components/HeritageImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  const {prices, owner, notices} = useRestaurant();

  const featuredItems = MENU_ITEMS.filter((item) => item.signature).slice(0, 6);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative w-full min-h-[540px] lg:min-h-[620px] flex items-end overflow-hidden bg-[#1A1613]">
        <HeritageImage
          src={RESTAURANT_IMAGES.hero}
          alt="Warm terracotta heritage dining hall inside Antique Mardol Restaurant in Verna, Goa"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#120F0D]/92 via-[#120F0D]/55 to-[#120F0D]/20"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#E8CFA0] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Verna, Goa</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#D4AF63] text-[#D4AF63]" />
                {RESTAURANT_INFO.rating} / 5 ({RESTAURANT_INFO.reviewCountLabel} Google reviews)
              </span>
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.08] tracking-tight text-[#FAF5EE]">
              Antique Mardol Restaurant
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#EFE6D8] max-w-xl">
              {RESTAURANT_INFO.tagline} Fresh coastal seafood, slow-simmered Goan curries, smoky
              tandoor platters, and copper-handi biryanis served daily across lunch and dinner.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#9E3A26] hover:bg-[#B4462F] text-[#FAF5EE] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Explore Menu
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md bg-[#FAF5EE]/15 hover:bg-[#FAF5EE]/25 border border-[#FAF5EE]/35 text-[#FAF5EE] backdrop-blur-sm transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#D4AF63]" />
                Call {RESTAURANT_INFO.phoneDisplay}
              </a>
              <a
                href={RESTAURANT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md bg-[#FAF5EE]/12 hover:bg-[#FAF5EE]/22 border border-[#FAF5EE]/30 text-[#FAF5EE] backdrop-blur-sm transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF63]" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Highlights Strip */}
      <section className="border-b border-[#DFD2C0] dark:border-[#2F2822] bg-[#F2EAE0] dark:bg-[#1B1714]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 mt-0.5 shrink-0 text-[#9E3A26] dark:text-[#D4AF63]" />
              <div>
                <h2 className="text-sm font-semibold font-body text-[#1E1B18] dark:text-[#F4EEE5]">
                  Lunch Shift Daily
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5A5147] dark:text-[#C4B8AA] tabular-nums">
                  Mon 12:30 – 4:00 PM · Tue–Sun 12:00 – 4:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 mt-0.5 shrink-0 text-[#9E3A26] dark:text-[#D4AF63]" />
              <div>
                <h2 className="text-sm font-semibold font-body text-[#1E1B18] dark:text-[#F4EEE5]">
                  Dinner Shift Daily
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5A5147] dark:text-[#C4B8AA] tabular-nums">
                  Mon–Sat 7:00 – 10:30 PM · Sun until 11:30 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Star className="h-5 w-5 mt-0.5 shrink-0 text-[#9E3A26] dark:text-[#D4AF63]" />
              <div>
                <h2 className="text-sm font-semibold font-body text-[#1E1B18] dark:text-[#F4EEE5] tabular-nums">
                  4.1 / 5 Google Rating
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5A5147] dark:text-[#C4B8AA]">
                  Trusted by {RESTAURANT_INFO.reviewCountLabel} diners across Goa & visitors.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 mt-0.5 shrink-0 text-[#9E3A26] dark:text-[#D4AF63]" />
              <div>
                <h2 className="text-sm font-semibold font-body text-[#1E1B18] dark:text-[#F4EEE5]">
                  Highway Bypass Access
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5A5147] dark:text-[#C4B8AA]">
                  {RESTAURANT_INFO.shortAddress}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-[#9E3A26] dark:text-[#D4AF63]">
              From our kitchen · Editable placeholder prices
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
              Signature Dishes
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9E3A26] dark:text-[#D4AF63] hover:underline cursor-pointer whitespace-nowrap shrink-0"
          >
            View full 7-category menu
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col h-full rounded-lg overflow-hidden border border-[#E2D6C5] dark:border-[#2E2721] bg-[#FFFDF9] dark:bg-[#1E1A17] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE6D8] dark:bg-[#27221E]">
                <HeritageImage
                  src={item.image || RESTAURANT_IMAGES.seafood}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <p className="text-xs text-[#6B5F52] dark:text-[#B5A798]">
                    {item.category} · {item.dietary}
                  </p>
                  <div className="mt-1.5 flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                      {item.name}
                    </h3>
                    <span className="text-base font-semibold text-[#9E3A26] dark:text-[#D4AF63] tabular-nums shrink-0">
                      {formatINR(prices[item.id] ?? item.defaultPrice)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5147] dark:text-[#C4B8AA]">
                    {item.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="self-start text-xs font-semibold text-[#1E1B18] dark:text-[#EFE6D8] hover:text-[#9E3A26] dark:hover:text-[#D4AF63] transition-colors cursor-pointer"
                >
                  Edit price or view category →
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Editable Shift Notice Line */}
        <div className="mt-10 rounded-lg border border-[#DECBB0] dark:border-[#3A3027] bg-[#F6EFE4] dark:bg-[#1D1915] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-[#4A4139] dark:text-[#D8CCC0]">
            <span className="font-semibold text-[#9E3A26] dark:text-[#D4AF63]">
              Today’s Notice:{' '}
            </span>
            {notices.generalNotice}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="text-sm font-semibold text-[#9E3A26] dark:text-[#D4AF63] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Reserve a table →
          </button>
        </div>
      </section>

      <div className="heritage-rule max-w-7xl mx-auto" />

      {/* Owner Welcome Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch rounded-lg border border-[#DFD2C0] dark:border-[#2F2822] bg-[#FFFDF9] dark:bg-[#1E1A17] p-6 sm:p-10">
          {/* Owner Photo Placeholder */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-full min-h-[280px] rounded-md overflow-hidden border border-dashed border-[#C7B396] dark:border-[#4A3F33] bg-[#F4ECE0] dark:bg-[#25201B] flex flex-col items-center justify-center text-center p-6">
              {owner.photoDataUrl ? (
                <img
                  src={owner.photoDataUrl}
                  alt={owner.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <>
                  <div className="h-16 w-16 rounded-full border border-[#C7B396] dark:border-[#4A3F33] flex items-center justify-center text-[#9E3A26] dark:text-[#D4AF63] mb-4">
                    <User className="h-8 w-8" strokeWidth={1.5} />
                  </div>
                  <p className="font-display text-lg font-medium text-[#1E1B18] dark:text-[#F4EEE5]">
                    Owner Photo Placeholder
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B5F52] dark:text-[#B5A798] max-w-[210px]">
                    Upload the host or founder’s portrait on the Gallery &amp; Owner page.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#9E3A26] dark:text-[#D4AF63]">
                A note from our host · Editable placeholder
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                {owner.welcomeHeadline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4C433B] dark:text-[#CFC3B5] max-w-2xl">
                {owner.welcomeNote}
              </p>
              <blockquote className="mt-5 font-display italic text-lg text-[#6A4A1C] dark:text-[#E1C58A]">
                {owner.quote}
              </blockquote>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-[#EAE0D2] dark:border-[#312A24]">
              <div>
                <p className="text-base font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                  {owner.name}
                </p>
                <p className="text-xs text-[#6B5F52] dark:text-[#B5A798]">
                  {owner.role} · {owner.sinceYear}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md border border-[#9E3A26] dark:border-[#D4AF63] text-[#9E3A26] dark:text-[#D4AF63] hover:bg-[#9E3A26] hover:text-[#FAF5EE] dark:hover:bg-[#D4AF63] dark:hover:text-[#141210] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Gallery &amp; Owner Story
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Preview */}
      <section className="bg-[#F2EAE0] dark:bg-[#191613] border-t border-[#DFD2C0] dark:border-[#2F2822]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#9E3A26] dark:text-[#D4AF63] tabular-nums">
                4.1 / 5 from {RESTAURANT_INFO.reviewCountLabel} Google reviews
              </p>
              <h2 className="mt-1 text-3xl sm:text-4xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                Guest Impressions
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-sm font-semibold text-[#1E1B18] dark:text-[#F4EEE5] hover:text-[#9E3A26] dark:hover:text-[#D4AF63] transition-colors cursor-pointer"
              >
                About &amp; Reviews →
              </button>
              <a
                href={RESTAURANT_INFO.writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9E3A26] dark:text-[#D4AF63] hover:underline"
              >
                Write a Google review
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SAMPLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between h-full rounded-lg border border-[#DED1BE] dark:border-[#322B24] bg-[#FFFDF9] dark:bg-[#201C18] p-5"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-[#B0873E] dark:text-[#D4AF63]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({length: 5}).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < review.rating
                            ? 'fill-[#B0873E] dark:fill-[#D4AF63]'
                            : 'text-[#D6C8B4] dark:text-[#443B32]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#3A332C] dark:text-[#DFD5C8]">
                    “{review.quote}”
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#ECE2D5] dark:border-[#2E2822]">
                  <p className="text-sm font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                    {review.author}
                  </p>
                  <p className="text-xs text-[#6B5F52] dark:text-[#B5A798] mt-0.5">
                    {review.context} · {review.dateLabel}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Quick split hours bar */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {SPLIT_HOURS.map((day) => (
              <div
                key={day.id}
                className="rounded-lg border border-[#DED1BE] dark:border-[#322B24] bg-[#FAF5EE] dark:bg-[#1E1A17] px-5 py-4 tabular-nums"
              >
                <p className="text-sm font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                  {day.label}
                </p>
                <p className="mt-1 text-xs text-[#5A5147] dark:text-[#C4B8AA]">
                  Lunch: {day.lunch}
                </p>
                <p className="mt-0.5 text-xs text-[#5A5147] dark:text-[#C4B8AA]">
                  Dinner: {day.dinner}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
