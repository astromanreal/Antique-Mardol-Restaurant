import {useState} from 'react';
import {Menu, Moon, Sun, X} from 'lucide-react';
import {PageId, RESTAURANT_INFO} from '../data/restaurantData';
import {useRestaurant} from './EditableContext';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: {id: PageId; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'menu', label: 'Menu'},
  {id: 'gallery', label: 'Gallery & Owner'},
  {id: 'about', label: 'About & Reviews'},
  {id: 'contact', label: 'Contact'},
];

export function Navbar({currentPage, onNavigate}: NavbarProps) {
  const {theme, toggleTheme} = useRestaurant();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#DFD2C0] dark:border-[#2F2822] bg-[#FAF5EE]/95 dark:bg-[#141210]/95 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1E1B18] dark:text-[#F4EEE5] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#9E3A26] dark:hover:text-[#D4AF63] transition-colors"
          aria-label="Go to Antique Mardol Restaurant home"
        >
          {RESTAURANT_INFO.shortName}
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'text-[#9E3A26] dark:text-[#D4AF63] font-semibold'
                    : 'text-[#4C433B] dark:text-[#C8BCB0] hover:text-[#1E1B18] dark:hover:text-[#F4EEE5]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#9E3A26] dark:bg-[#D4AF63]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Prominent Light/Dark Mode toggle + mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border border-[#CFC0AC] dark:border-[#3D342C] bg-[#F2EAE0] dark:bg-[#231E1A] text-[#1E1B18] dark:text-[#F4EEE5] hover:bg-[#E7DAC9] dark:hover:bg-[#2E2722] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-[#D4AF63]" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#9E3A26]" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-[#CFC0AC] dark:border-[#3D342C] text-[#1E1B18] dark:text-[#F4EEE5] hover:bg-[#EFE6D8] dark:hover:bg-[#231E1A] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down panel */}
      {mobileOpen && (
        <div className="md:hidden border-b border-[#DFD2C0] dark:border-[#2F2822] bg-[#FAF5EE] dark:bg-[#181512] shadow-lg">
          <nav aria-label="Mobile navigation" className="px-4 py-3 flex flex-col">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`text-left py-3 px-2 text-base font-medium border-b last:border-b-0 border-[#EAE0D2] dark:border-[#2A241F] cursor-pointer transition-colors ${
                    active
                      ? 'text-[#9E3A26] dark:text-[#D4AF63] font-semibold'
                      : 'text-[#3A332C] dark:text-[#DED4C7]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
