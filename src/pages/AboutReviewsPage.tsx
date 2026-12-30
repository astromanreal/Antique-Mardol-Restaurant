import {Clock, ExternalLink, MapPin, Star} from 'lucide-react';
import {
  RATING_BREAKDOWN,
  RESTAURANT_IMAGES,
  RESTAURANT_INFO,
  SAMPLE_REVIEWS,
  SPLIT_HOURS,
} from '../data/restaurantData';
import {useRestaurant} from '../components/EditableContext';
import {HeritageImage} from '../components/HeritageImage';

export function AboutReviewsPage() {
  const {notices} = useRestaurant();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Restaurant Story Split */}
      <section aria-label="About Antique Mardol Restaurant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#9E3A26] dark:text-[#D4AF63]">
                Our Story · Verna, Goa
              </p>
              <h1 className="mt-2 text-3xl sm:text-5xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                About Antique Mardol
              </h1>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#4C433B] dark:text-[#CFC3B5]">
                <p>
                  Set along the Panaji – Farmagudi – Margao Highway Bypass Road in Verna, Antique
                  Mardol Restaurant brings together the coastal warmth of Goan family cooking with
                  beloved Indian classics designed for unhurried meals.
                </p>
                <p>
                  Whether you are travelling between Panaji, Ponda, and South Goa or gathering with
                  family for a Sunday dinner, our kitchen opens across dedicated lunch and dinner
                  shifts so every curry, tandoor platter, and rava-fried catch arrives freshly
                  prepared.
                </p>
                <p>
                  The warm terracotta, teakwood, and brass dining room welcomes couples, local
                  professionals, and large celebration tables alike—with easy roadside access right
                  in the heart of Verna.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-5 border-t border-[#DFD2C0] dark:border-[#2F2822] text-sm tabular-nums">
              <div>
                <p className="text-2xl font-display font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                  4.1 / 5
                </p>
                <p className="text-xs text-[#6B5F52] dark:text-[#B5A798]">Google Rating</p>
              </div>
              <div>
                <p className="text-2xl font-display font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                  {RESTAURANT_INFO.reviewCountLabel}+
                </p>
                <p className="text-xs text-[#6B5F52] dark:text-[#B5A798]">Verified Reviews</p>
              </div>
              <div>
                <p className="text-2xl font-display font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                  2 Shifts
                </p>
                <p className="text-xs text-[#6B5F52] dark:text-[#B5A798]">Daily Lunch &amp; Dinner</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 overflow-hidden rounded-lg border border-[#DFD2C0] dark:border-[#2F2822] min-h-[300px]">
            <HeritageImage
              src={RESTAURANT_IMAGES.exterior}
              alt="Exterior view of Antique Mardol Restaurant in Verna, Goa at dusk"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <div className="heritage-rule my-16" />

      {/* Split-Shift Operating Schedule */}
      <section aria-label="Split lunch and dinner schedule">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-[#9E3A26] dark:text-[#D4AF63]">
              Kitchen Hours
            </p>
            <h2 className="mt-1 text-3xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
              Split Lunch &amp; Dinner Timings
            </h2>
          </div>
          <p className="text-xs text-[#6B5F52] dark:text-[#B5A798] flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#9E3A26] dark:text-[#D4AF63]" />
            {RESTAURANT_INFO.shortAddress}
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[#DFD2C0] dark:border-[#2F2822] bg-[#FFFDF9] dark:bg-[#1E1A17]">
          <table className="w-full text-left text-sm tabular-nums">
            <thead className="bg-[#F2EAE0] dark:bg-[#25201B] text-[#3A332C] dark:text-[#E6DDD0]">
              <tr>
                <th className="py-3.5 px-5 font-semibold">Day</th>
                <th className="py-3.5 px-5 font-semibold">Lunch Shift</th>
                <th className="py-3.5 px-5 font-semibold">Dinner Shift</th>
                <th className="py-3.5 px-5 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE0D2] dark:divide-[#2E2822]">
              {SPLIT_HOURS.map((row) => (
                <tr key={row.id}>
                  <td className="py-4 px-5 font-semibold text-[#1E1B18] dark:text-[#F4EEE5] whitespace-nowrap">
                    {row.label}
                  </td>
                  <td className="py-4 px-5 text-[#4C433B] dark:text-[#CFC3B5] whitespace-nowrap">
                    {row.lunch}
                  </td>
                  <td className="py-4 px-5 text-[#4C433B] dark:text-[#CFC3B5] whitespace-nowrap">
                    {row.dinner}
                  </td>
                  <td className="py-4 px-5 text-xs text-[#6B5F52] dark:text-[#B5A798]">
                    {row.note || 'Standard split-shift service'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-start gap-2.5 text-xs text-[#5A5147] dark:text-[#C4B8AA]">
          <Clock className="h-4 w-4 mt-0.5 shrink-0 text-[#9E3A26] dark:text-[#D4AF63]" />
          <p>{notices.generalNotice}</p>
        </div>
      </section>

      <div className="heritage-rule my-16" />

      {/* Google Rating & Reviews */}
      <section aria-label="Google reviews and ratings">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Rating Summary Card */}
          <div className="lg:col-span-4 rounded-lg border border-[#DFD2C0] dark:border-[#2F2822] bg-[#FFFDF9] dark:bg-[#1E1A17] p-6 sm:p-8">
            <p className="text-xs font-medium text-[#9E3A26] dark:text-[#D4AF63]">
              Google Maps Rating
            </p>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-display text-5xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5] tabular-nums">
                {RESTAURANT_INFO.rating}
              </span>
              <span className="text-sm text-[#6B5F52] dark:text-[#B5A798]">out of 5</span>
            </div>
            <div
              className="mt-2 flex items-center gap-1 text-[#B0873E] dark:text-[#D4AF63]"
              aria-label="4.1 out of 5 stars"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className={`h-4 w-4 ${
                    n <= 4
                      ? 'fill-[#B0873E] dark:fill-[#D4AF63]'
                      : 'text-[#D6C8B4] dark:text-[#443B32]'
                  }`}
                />
              ))}
              <span className="ml-2 text-xs text-[#6B5F52] dark:text-[#B5A798] tabular-nums">
                {RESTAURANT_INFO.reviewCountLabel} reviews
              </span>
            </div>

            <div className="mt-6 space-y-2.5">
              {RATING_BREAKDOWN.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs tabular-nums">
                  <span className="w-6 text-[#5A5147] dark:text-[#C4B8AA]">{row.stars}★</span>
                  <div className="flex-1 h-2 rounded-full bg-[#EFE6D8] dark:bg-[#2C2520] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#9E3A26] dark:bg-[#D4AF63]"
                      style={{width: `${row.percent}%`}}
                    />
                  </div>
                  <span className="w-8 text-right text-[#6B5F52] dark:text-[#B5A798]">
                    {row.percent}%
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-[#7A6D5F] dark:text-[#9E9183]">
              Bar breakdown is an illustrative estimate matching the 4.1/5 overall Google rating.
            </p>

            <a
              href={RESTAURANT_INFO.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-[#9E3A26] hover:bg-[#7F2D1D] dark:bg-[#C85A42] dark:hover:bg-[#D96B52] text-[#FAF5EE] transition-colors"
            >
              Write a Review on Google Maps
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Sample Customer Review Cards */}
          <div className="lg:col-span-8">
            <div className="flex items-baseline justify-between gap-4 mb-5">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                Sample Guest Highlights
              </h2>
              <span className="text-xs text-[#6B5F52] dark:text-[#B5A798]">
                Illustrative dining stories
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {SAMPLE_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between h-full rounded-lg border border-[#E2D6C5] dark:border-[#2E2721] bg-[#FFFDF9] dark:bg-[#1E1A17] p-6"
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
          </div>
        </div>
      </section>
    </div>
  );
}
