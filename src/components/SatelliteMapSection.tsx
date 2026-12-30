import {MapPin, Navigation, Phone} from 'lucide-react';
import {RESTAURANT_INFO} from '../data/restaurantData';

interface SatelliteMapSectionProps {
  variant?: 'strip' | 'full';
}

export function SatelliteMapSection({variant = 'strip'}: SatelliteMapSectionProps) {
  if (variant === 'full') {
    return (
      <section aria-label="Satellite location map" className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#9E3A26] dark:text-[#D4AF63]">
              Satellite view · Zoom 20x
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
              Find Us on the Verna Bypass
            </h2>
            <p className="mt-1 text-sm text-[#5A5147] dark:text-[#C4B8AA] tabular-nums">
              {RESTAURANT_INFO.address} · {RESTAURANT_INFO.coordinates.label}
            </p>
          </div>
          <a
            href={RESTAURANT_INFO.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#9E3A26] hover:bg-[#7F2D1D] dark:bg-[#C85A42] dark:hover:bg-[#D96B52] text-[#FAF5EE] transition-colors whitespace-nowrap shrink-0"
          >
            <Navigation className="h-4 w-4" />
            Get Directions
          </a>
        </div>

        <div className="w-full overflow-hidden rounded-lg border border-[#D8CBB8] dark:border-[#3A322B] bg-[#EFE6D8] dark:bg-[#201C19]">
          <iframe
            title="Antique Mardol Restaurant Satellite Map View"
            src={RESTAURANT_INFO.satelliteMapEmbedUrl}
            className="w-full h-[380px] sm:h-[460px] lg:h-[520px] border-0 block"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    );
  }

  return (
    <div className="border-t border-[#DFD2C0] dark:border-[#312A24] bg-[#F2EAE0] dark:bg-[#191613]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#9E3A26] dark:text-[#D4AF63]">
                Satellite location · Verna, Goa
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                Zoomed-In Map View
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5A5147] dark:text-[#C4B8AA]">
                Right along the Panaji – Farmagudi – Margao Highway Bypass Road in Verna, easy to
                reach from both Panaji and South Goa with direct roadside access.
              </p>
              <div className="mt-4 space-y-2 text-sm text-[#3A332C] dark:text-[#DFD5C8]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#9E3A26] dark:text-[#D4AF63]" />
                  <span>{RESTAURANT_INFO.address}</span>
                </p>
                <p className="text-xs text-[#6B5F52] dark:text-[#A99C8E] pl-6 tabular-nums">
                  Coordinates: {RESTAURANT_INFO.coordinates.label}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={RESTAURANT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md bg-[#9E3A26] hover:bg-[#7F2D1D] dark:bg-[#C85A42] dark:hover:bg-[#D96B52] text-[#FAF5EE] transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border border-[#C9B9A2] dark:border-[#423830] text-[#1E1B18] dark:text-[#F4EEE5] hover:bg-[#E7DAC9] dark:hover:bg-[#27221E] transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#9E3A26] dark:text-[#D4AF63]" />
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 overflow-hidden rounded-lg border border-[#D8CBB8] dark:border-[#3A322B] bg-[#E8DDD0] dark:bg-[#201C19] min-h-[260px]">
            <iframe
              title="Antique Mardol Restaurant Zoomed-In Satellite View"
              src={RESTAURANT_INFO.satelliteMapEmbedUrl}
              className="w-full h-[280px] sm:h-[320px] lg:h-full lg:min-h-[300px] border-0 block"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
