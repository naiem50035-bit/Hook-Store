import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GarmentCategory } from '../data/catalog';

interface NavbarProps {
  currentPage: 'home' | 'shop' | 'about' | 'contact' | 'privacy';
  bagCount: number;
  onOpenBag: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateShop: (category?: 'All' | GarmentCategory) => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onNavigatePrivacy: () => void;
}

export function Navbar({
  currentPage,
  bagCount,
  onOpenBag,
  onNavigateHome,
  onNavigateShop,
  onNavigateAbout,
  onNavigateContact,
  onNavigatePrivacy,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleShopClick = (category: 'All' | GarmentCategory = 'All') => {
    setMobileMenuOpen(false);
    onNavigateShop(category);
  };

  const handleHomeSectionClick = (sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  const handleAboutClick = () => {
    setMobileMenuOpen(false);
    onNavigateAbout();
  };

  const handleContactClick = () => {
    setMobileMenuOpen(false);
    onNavigateContact();
  };

  const handlePrivacyClick = () => {
    setMobileMenuOpen(false);
    onNavigatePrivacy();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#EAE2D7]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleHomeSectionClick('top');
          }}
          className="font-display text-2xl font-semibold tracking-[0.14em] text-[#23140B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3E2516]"
        >
          HOOK
        </a>

        {/* Zone 2: 4 concise single-line nav links (Craftsmanship replaced by About Us) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5E3D28]"
        >
          <button
            type="button"
            onClick={() => handleShopClick('All')}
            className={`whitespace-nowrap shrink-0 hover:text-[#23140B] underline-offset-4 hover:underline transition-colors duration-150 cursor-pointer ${
              currentPage === 'shop' ? 'text-[#23140B] underline' : ''
            }`}
          >
            Shop
          </button>
          <button
            type="button"
            onClick={handleAboutClick}
            className={`whitespace-nowrap shrink-0 hover:text-[#23140B] underline-offset-4 hover:underline transition-colors duration-150 cursor-pointer ${
              currentPage === 'about' ? 'text-[#23140B] underline' : ''
            }`}
          >
            About Us
          </button>
          <button
            type="button"
            onClick={handleContactClick}
            className={`whitespace-nowrap shrink-0 hover:text-[#23140B] underline-offset-4 hover:underline transition-colors duration-150 cursor-pointer ${
              currentPage === 'contact' ? 'text-[#23140B] underline' : ''
            }`}
          >
            Contact
          </button>
          <button
            type="button"
            onClick={handlePrivacyClick}
            className={`whitespace-nowrap shrink-0 hover:text-[#23140B] underline-offset-4 hover:underline transition-colors duration-150 cursor-pointer ${
              currentPage === 'privacy' ? 'text-[#23140B] underline' : ''
            }`}
          >
            Privacy &amp; Policy
          </button>
        </nav>

        {/* Zone 3: 1 primary stylish cart icon action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping cart, ${bagCount} items`}
            title="Shopping Cart"
            className="group relative w-10 h-10 rounded-full border border-[#D8CEC1] bg-[#FAF8F5] text-[#23140B] hover:bg-[#3E2516] hover:border-[#3E2516] hover:text-white transition-all duration-150 inline-flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E2516]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-[18px] h-[18px] transition-transform duration-150 group-hover:scale-105"
              aria-hidden="true"
            >
              <circle cx="9" cy="20" r="1.25" />
              <circle cx="17" cy="20" r="1.25" />
              <path d="M2.5 3.5h2.7l2.1 10.6a1.5 1.5 0 0 0 1.47 1.2h8.63a1.5 1.5 0 0 0 1.46-1.15l1.39-5.65H6.2" />
            </svg>
            {bagCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#3E2516] text-white group-hover:bg-[#6E442B] border border-white text-[10px] font-semibold tabular-nums flex items-center justify-center leading-none">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 text-[#23140B] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile 3-bar Navigation Drawer (Craftsmanship removed, About Us added) */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-white border-t border-[#EAE2D7] px-6 py-4 flex flex-col gap-3 text-sm font-medium text-[#3E2516]"
        >
          <button
            type="button"
            onClick={() => handleHomeSectionClick('top')}
            className={`text-left py-2 border-b border-[#F3EFEA] hover:text-[#23140B] cursor-pointer ${
              currentPage === 'home' ? 'font-semibold text-[#23140B]' : ''
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleShopClick('All')}
            className={`text-left py-2 border-b border-[#F3EFEA] hover:text-[#23140B] cursor-pointer ${
              currentPage === 'shop' ? 'font-semibold text-[#23140B]' : ''
            }`}
          >
            Shop
          </button>
          <button
            type="button"
            onClick={handleAboutClick}
            className={`text-left py-2 border-b border-[#F3EFEA] hover:text-[#23140B] cursor-pointer ${
              currentPage === 'about' ? 'font-semibold text-[#23140B]' : ''
            }`}
          >
            About Us
          </button>
          <button
            type="button"
            onClick={handleContactClick}
            className={`text-left py-2 border-b border-[#F3EFEA] hover:text-[#23140B] cursor-pointer ${
              currentPage === 'contact' ? 'font-semibold text-[#23140B]' : ''
            }`}
          >
            Contact
          </button>
          <button
            type="button"
            onClick={handlePrivacyClick}
            className={`text-left py-2 hover:text-[#23140B] cursor-pointer ${
              currentPage === 'privacy' ? 'font-semibold text-[#23140B]' : ''
            }`}
          >
            Privacy &amp; Policy
          </button>
        </nav>
      )}
    </header>
  );
}
