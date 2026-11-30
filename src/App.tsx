import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  GarmentCategory,
  GarmentSize,
  PRODUCTS,
  Product,
} from './data/catalog';
import { Navbar } from './components/Navbar';
import { HeroShowcaseAnimation } from './components/HeroShowcaseAnimation';
import { ProductCard } from './components/ProductCard';
import { ShopPage } from './components/ShopPage';
import { ContactPage } from './components/ContactPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { AboutUsPage } from './components/AboutUsPage';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, CartItem } from './components/CartDrawer';

type CategoryFilter = 'All' | GarmentCategory;
type SortOption = 'featured' | 'price-asc' | 'price-desc';

const CATEGORIES: CategoryFilter[] = ['All', 'Pants', 'Shirt', 'T-Shirt', 'Hoodie', 'Jacket'];
const HOME_FEATURED_PRODUCTS = PRODUCTS.slice(0, 6);

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'shop' | 'about' | 'contact' | 'privacy'>('home');
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [shopCategory, setShopCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [addedNotice, setAddedNotice] = useState<string | null>(null);
  const [recentlyAddedIds, setRecentlyAddedIds] = useState<Record<string, boolean>>({});

  const filteredHomeProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const source = selectedCategory === 'All' && query === '' ? HOME_FEATURED_PRODUCTS : PRODUCTS;
    const list = source.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.colorwayLabel.toLowerCase().includes(query) ||
        item.fabric.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const bagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavigateShop = (category: CategoryFilter = 'All') => {
    setShopCategory(category);
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (sectionId?: string) => {
    setCurrentPage('home');
    if (sectionId && sectionId !== 'top') {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateContact = () => {
    setCurrentPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigatePrivacy = () => {
    setCurrentPage('privacy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateAbout = () => {
    setCurrentPage('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToBag = (product: Product, size: GarmentSize, color: string) => {
    const key = `${product.id}-${size}-${color}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { key, product, size, color, quantity: 1 }];
    });

    setRecentlyAddedIds((prev) => ({ ...prev, [product.id]: true }));
    window.setTimeout(() => {
      setRecentlyAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);

    setAddedNotice(`${product.name} (${size}) added to cart`);
    window.setTimeout(() => {
      setAddedNotice((current) =>
        current === `${product.name} (${size}) added to cart` ? null : current
      );
    }, 3200);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const ribbonItems = [
    'Tailored in White & Brown',
    'Unbleached Organic Cotton',
    'Belgian Heavyweight Linen',
    'Biella Merino Wool',
    'Pants · Shirt · T-Shirt · Hoodie · Jacket',
    'Complimentary Shipping ৳5,000+',
  ];

  return (
    <div id="top" className="min-h-screen bg-white text-[#23140B] flex flex-col">
      {/* Slim Dismissible Announcement Strip */}
      {!bannerDismissed && (
        <div className="bg-[#3E2516] text-white h-9 px-6 flex items-center justify-center relative text-xs tracking-wide">
          <p className="truncate pr-6">
            Autumn / Winter White &amp; Brown Capsule — Complimentary express shipping over ৳5,000 BDT
          </p>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="absolute right-4 p-1 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Top Navigation */}
      <Navbar
        currentPage={currentPage}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onNavigateHome={handleNavigateHome}
        onNavigateShop={handleNavigateShop}
        onNavigateAbout={handleNavigateAbout}
        onNavigateContact={handleNavigateContact}
        onNavigatePrivacy={handleNavigatePrivacy}
      />

      {currentPage === 'shop' ? (
        <main className="flex-1 flex flex-col">
          <ShopPage
            selectedCategory={shopCategory}
            onSelectCategory={setShopCategory}
            recentlyAddedIds={recentlyAddedIds}
            onSelectProduct={setActiveProduct}
            onAddToBag={handleAddToBag}
            onBackHome={() => handleNavigateHome('top')}
          />
        </main>
      ) : currentPage === 'about' ? (
        <main className="flex-1 flex flex-col">
          <AboutUsPage
            onBackHome={() => handleNavigateHome('top')}
            onNavigateShop={() => handleNavigateShop('All')}
          />
        </main>
      ) : currentPage === 'contact' ? (
        <main className="flex-1 flex flex-col">
          <ContactPage onBackHome={() => handleNavigateHome('top')} />
        </main>
      ) : currentPage === 'privacy' ? (
        <main className="flex-1 flex flex-col">
          <PrivacyPolicyPage
            onBackHome={() => handleNavigateHome('top')}
            onNavigateContact={handleNavigateContact}
          />
        </main>
      ) : (
        <main className="flex-1">
          {/* Section 1: Storefront Hero */}
          <section className="border-b border-[#EAE2D7] bg-white">
            <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-10 lg:py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                {/* Left Editorial Copy */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5 flex flex-col justify-between py-2"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#7A5C48] mb-5">
                      <span>Autumn / Winter Capsule</span>
                      <span aria-hidden="true">·</span>
                      <span>White &amp; Brown Palette</span>
                    </div>

                    <h1 className="font-display text-[clamp(2.5rem,4.2vw,3.85rem)] font-semibold leading-[1.06] tracking-tight text-[#23140B] [text-wrap:balance]">
                      Tailored in White and Earth.
                    </h1>

                    <p className="mt-5 text-[15px] leading-[1.65] text-[#5E3D28] max-w-md">
                      HOOK crafts quiet, architectural essentials—pants, shirts, t-shirts, hoodies,
                      and jackets—exclusively in unbleached whites and deep roasted browns.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => handleNavigateShop('All')}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#3E2516] text-white text-sm font-medium tracking-wide hover:bg-[#23140B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Explore Shop</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <a
                        href="#craftsmanship"
                        className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#3E2516] hover:text-[#23140B] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Our Materials</span>
                      </a>
                    </div>
                  </div>

                  {/* Quiet Craft Anchor Metadata */}
                  <div className="mt-10 pt-6 border-t border-[#EAE2D7] grid grid-cols-3 gap-4 text-xs">
                    <div>
                      <p className="font-medium text-[#23140B] tabular-nums">
                        {PRODUCTS.length} Pieces
                      </p>
                      <p className="mt-0.5 text-[#7A5C48]">Full Archive</p>
                    </div>
                    <div>
                      <p className="font-medium text-[#23140B]">Natural Fibres</p>
                      <p className="mt-0.5 text-[#7A5C48]">Cotton, Linen, Wool</p>
                    </div>
                    <div>
                      <p className="font-medium text-[#23140B]">30-Day Returns</p>
                      <p className="mt-0.5 text-[#7A5C48]">bKash, Nagad &amp; COD</p>
                    </div>
                  </div>
                </motion.div>

                {/* Right / Below Hero Animated Showcase */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7"
                >
                  <HeroShowcaseAnimation onSelectProduct={setActiveProduct} />
                </motion.div>
              </div>
            </div>
          </section>

          {/* Stylish Animated Editorial Ribbon Below Hero */}
          <div
            aria-label="HOOK Capsule Highlights"
            className="bg-[#FAF8F5] border-b border-[#EAE2D7] overflow-hidden py-4 select-none"
          >
            <div className="animate-hook-marquee flex items-center">
              {[0, 1].map((loopIndex) => (
                <div
                  key={loopIndex}
                  aria-hidden={loopIndex === 1}
                  className="flex items-center shrink-0"
                >
                  {ribbonItems.map((text, idx) => (
                    <div key={`${loopIndex}-${idx}`} className="flex items-center shrink-0">
                      <span
                        className={`px-6 whitespace-nowrap ${
                          idx % 2 === 0
                            ? 'font-display italic text-xl sm:text-2xl text-[#23140B]'
                            : 'text-xs font-medium tracking-[0.12em] text-[#7A5C48]'
                        }`}
                      >
                        {text}
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rotate-45 bg-[#8B5E3C]/60 shrink-0"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Featured Collection Grid (Home Highlights) */}
          <section id="collection" className="py-16 lg:py-24 bg-white">
            <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
              {/* Section Header */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#EAE2D7]">
                <div>
                  <p className="text-xs text-[#7A5C48] mb-2">
                    Curated Apparel · White &amp; Brown
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#23140B]">
                    Featured Collection
                  </h2>
                </div>

                {/* Filter Tabs, Search & Sort Toolbar */}
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    role="group"
                    aria-label="Filter by garment category"
                    className="inline-flex flex-wrap items-center p-1 bg-[#FAF8F5] border border-[#EAE2D7]"
                  >
                    {CATEGORIES.map((category) => {
                      const active = selectedCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setSelectedCategory(category)}
                          className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#3E2516] text-white'
                              : 'text-[#5E3D28] hover:text-[#23140B]'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative">
                    <Search
                      className="w-3.5 h-3.5 text-[#8C715E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search garments..."
                      aria-label="Search garments"
                      className="pl-8 pr-3 py-2 text-xs bg-white border border-[#E6DDD1] text-[#23140B] placeholder:text-[#9A8575] w-44 sm:w-48 focus:outline-none focus:border-[#3E2516]"
                    />
                  </div>

                  <select
                    aria-label="Sort garments"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="px-3 py-2 text-xs bg-white border border-[#E6DDD1] text-[#3E2516] focus:outline-none focus:border-[#3E2516] cursor-pointer"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {/* Product Grid */}
              {filteredHomeProducts.length === 0 ? (
                <div className="py-20 text-center border-b border-[#EAE2D7]">
                  <p className="font-display text-2xl text-[#23140B]">
                    No garments match your selection
                  </p>
                  <p className="mt-2 text-sm text-[#7A5C48]">
                    Try clearing your search or viewing all categories.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All');
                      setSearchQuery('');
                    }}
                    className="mt-5 px-5 py-2.5 bg-[#3E2516] text-white text-xs font-medium hover:bg-[#23140B] transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {filteredHomeProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isAdded={Boolean(recentlyAddedIds[product.id])}
                        onSelectProduct={setActiveProduct}
                        onAddToBag={handleAddToBag}
                      />
                    ))}
                  </div>

                  {/* Route to Full 12-Product Shop Page */}
                  <div className="mt-12 flex justify-center">
                    <button
                      type="button"
                      onClick={() => handleNavigateShop('All')}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#3E2516] bg-white text-[#3E2516] text-xs font-semibold tracking-wide hover:bg-[#3E2516] hover:text-white transition-colors duration-150 cursor-pointer"
                    >
                      <span>View All {PRODUCTS.length} Pieces in Shop</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </>
              )}
            </div>
          </section>

          {/* Section 3: Story & Craftsmanship */}
          <section id="craftsmanship" className="bg-[#23140B] text-white py-16 lg:py-24">
            <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
              <div className="max-w-2xl">
                <p className="text-xs text-[#D6C5B5] tracking-wide mb-3">
                  The HOOK Material Standard
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.1] text-white [text-wrap:balance]">
                  Two hues. Zero compromises in weave or drape.
                </h2>
                <p className="mt-5 text-[15px] leading-[1.7] text-[#E6DAD0]">
                  By restricting our entire wardrobe to chalk white, warm ivory, and roasted brown,
                  every HOOK garment pairs effortlessly across seasons without chasing fleeting trends.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/15">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    01. Undyed Whites &amp; Mineral Ivory
                  </h3>
                  <p className="mt-2 text-sm text-[#D6C5B5] leading-relaxed">
                    Long-staple Belgian flax and unbleached organic cotton twill preserve natural
                    grain and breathable everyday structure.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    02. Deep Roasted Cotton &amp; Wool
                  </h3>
                  <p className="mt-2 text-sm text-[#D6C5B5] leading-relaxed">
                    Heavyweight loopback fleece and Biella virgin wool twill dyed in rich chestnut and
                    espresso tones for enduring depth.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    03. Natural Horn &amp; Tailored Hardware
                  </h3>
                  <p className="mt-2 text-sm text-[#D6C5B5] leading-relaxed">
                    Every button and zip pull is finished in genuine dark tortoise horn or brushed
                    steel—built to age gracefully over years of wear.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* Section 4: Editorial Footer */}
      <footer className="bg-white border-t border-[#EAE2D7] py-14">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#EAE2D7]">
            <div className="md:col-span-5">
              <button
                type="button"
                onClick={() => handleNavigateHome('top')}
                className="font-display text-2xl font-semibold tracking-[0.14em] text-[#23140B] cursor-pointer"
              >
                HOOK
              </button>
              <p className="mt-3 text-sm text-[#5E3D28] leading-relaxed max-w-sm">
                Contemporary clothing studio dedicated to enduring white and brown wardrobe
                essentials.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-[#23140B] mb-3">Shop</h3>
              <ul className="space-y-2 text-sm text-[#5E3D28]">
                {CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => handleNavigateShop(cat)}
                      className="hover:text-[#23140B] hover:underline underline-offset-4 cursor-pointer"
                    >
                      {cat === 'All' ? 'All Garments' : cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold text-[#23140B] mb-3">Client Care</h3>
              <ul className="space-y-2 text-sm text-[#5E3D28]">
                <li>
                  <button
                    type="button"
                    onClick={handleNavigateAbout}
                    className="hover:text-[#23140B] hover:underline underline-offset-4 cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleNavigateContact}
                    className="hover:text-[#23140B] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleNavigatePrivacy}
                    className="hover:text-[#23140B] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Privacy &amp; Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setBagOpen(true)}
                    className="hover:text-[#23140B] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Shopping Bag
                  </button>
                </li>
                <li>Complimentary Shipping ৳5,000+</li>
                <li>30-Day Tailored Returns</li>
                <li>bKash, Nagad &amp; Cash on Delivery</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A5C48]">
            <p>© 2026 HOOK Clothing. All rights reserved.</p>
            <p>White &amp; Brown Capsule Storefront</p>
          </div>
        </div>
      </footer>

      {/* Non-blocking Add-to-Bag Feedback Toast */}
      {addedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 bg-[#23140B] text-white px-4 py-3 shadow-lg flex items-center gap-4 text-xs"
        >
          <span>{addedNotice}</span>
          <button
            type="button"
            onClick={() => {
              setAddedNotice(null);
              setBagOpen(true);
            }}
            className="underline underline-offset-4 font-medium text-[#EFE6DC] hover:text-white cursor-pointer whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}

      {/* Quick View Purchase Modal */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddToBag}
      />

      {/* Slide-over Bag & Checkout Drawer */}
      <CartDrawer
        isOpen={bagOpen}
        items={cartItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setCartItems([])}
      />
    </div>
  );
}
