import {MessageCircle, Navigation, Phone, Star} from 'lucide-react';
import {PageId, RESTAURANT_INFO, SPLIT_HOURS} from '../data/restaurantData';
import {SatelliteMapSection} from './SatelliteMapSection';

interface FooterProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: {id: PageId; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'menu', label: 'Menu'},
  {id: 'gallery', label: 'Gallery & Owner'},
  {id: 'about', label: 'About & Reviews'},
  {id: 'contact', label: 'Contact & Location'},
];

export function Footer({currentPage, onNavigate}: FooterProps) {
  return (
    <footer className="mt-auto">
      {/* Persistent zoomed-in Satellite View Map strip on every page except Contact (which has full-width map) */}
      {currentPage !== 'contact' && <SatelliteMapSection variant="strip" />}

      <div className="bg-[#1A1613] dark:bg-[#0F0D0B] text-[#EDE5DA] border-t border-[#2D2620]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand column */}
            <div className="lg:col-span-4">
              <p className="font-display text-2xl font-semibold text-[#FAF5EE]">
                {RESTAURANT_INFO.name}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#C4B8AA] max-w-sm">
                Heritage-inspired Goan and Indian dining located along the Panaji – Farmagudi –
                Margao Highway Bypass Road in Verna, Goa.
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm text-[#D4AF63] tabular-nums">
                <Star className="h-4 w-4 fill-[#D4AF63] text-[#D4AF63]" />
                <span className="font-semibold text-[#FAF5EE]">{RESTAURANT_INFO.rating} / 5</span>
                <span className="text-[#9E9183]">·</span>
                <span className="text-[#C4B8AA]">
                  {RESTAURANT_INFO.reviewCountLabel} Google reviews
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md bg-[#9E3A26] hover:bg-[#B4462F] text-[#FAF5EE] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
                <a
                  href={RESTAURANT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md border border-[#3E352D] hover:bg-[#2A231E] text-[#FAF5EE] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#D4AF63]" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Navigation column */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-wider text-[#D4AF63] font-body">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.id)}
                      className="text-[#C4B8AA] hover:text-[#FAF5EE] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Split hours column */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-wider text-[#D4AF63] font-body">
                Lunch & Dinner Hours
              </h3>
              <ul className="mt-4 space-y-3 text-sm tabular-nums">
                {SPLIT_HOURS.map((row) => (
                  <li key={row.id}>
                    <p className="font-medium text-[#FAF5EE]">{row.label}</p>
                    <p className="text-xs text-[#C4B8AA] mt-0.5">Lunch: {row.lunch}</p>
                    <p className="text-xs text-[#C4B8AA]">Dinner: {row.dinner}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location column */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-wider text-[#D4AF63] font-body">
                Location
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#C4B8AA]">
                {RESTAURANT_INFO.address}
              </p>
              <a
                href={RESTAURANT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#D4AF63] hover:text-[#E5C781] transition-colors"
              >
                <Navigation className="h-4 w-4" />
                Get Directions on Google Maps
              </a>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#2D2620] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9E9183]">
            <p>© {new Date().getFullYear()} {RESTAURANT_INFO.name}. Verna, Goa.</p>
            <p>Sample menu prices, owner biography, and split-shift notices are editable in-page.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
