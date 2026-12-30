import {useEffect, useState} from 'react';
import {PageId} from './data/restaurantData';
import {RestaurantProvider} from './components/EditableContext';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';
import {MenuPage} from './pages/MenuPage';
import {GalleryOwnerPage} from './pages/GalleryOwnerPage';
import {AboutReviewsPage} from './pages/AboutReviewsPage';
import {ContactLocationPage} from './pages/ContactLocationPage';

const VALID_PAGES: PageId[] = ['home', 'menu', 'gallery', 'about', 'contact'];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return (VALID_PAGES.includes(hash as PageId) ? hash : 'home') as PageId;
}

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Antique Mardol Restaurant – Goan & Indian Dining in Verna, Goa',
  menu: 'Menu – Antique Mardol Restaurant, Verna, Goa',
  gallery: 'Gallery & Owner Story – Antique Mardol Restaurant, Verna',
  about: 'About & Google Reviews (4.1/5) – Antique Mardol Restaurant',
  contact: 'Contact, Hours & Reservations – Antique Mardol Restaurant',
};

function AppShell() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5EE] dark:bg-[#141210] text-[#1E1B18] dark:text-[#F4EEE5] transition-colors">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'menu' && <MenuPage />}
        {currentPage === 'gallery' && <GalleryOwnerPage />}
        {currentPage === 'about' && <AboutReviewsPage />}
        {currentPage === 'contact' && <ContactLocationPage />}
      </main>

      <Footer currentPage={currentPage} onNavigate={handleNavigate} />
    </div>
  );
}

export default function App() {
  return (
    <RestaurantProvider>
      <AppShell />
    </RestaurantProvider>
  );
}
