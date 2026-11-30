import { useMemo, useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import {
  GarmentCategory,
  GarmentSize,
  GarmentTone,
  PRODUCTS,
  Product,
} from '../data/catalog';
import { ProductCard } from './ProductCard';

type CategoryFilter = 'All' | GarmentCategory;
type ToneFilter = 'All' | GarmentTone;
type SortOption = 'featured' | 'price-asc' | 'price-desc';

const CATEGORIES: CategoryFilter[] = ['All', 'Pants', 'Shirt', 'T-Shirt', 'Hoodie', 'Jacket'];
const TONES: ToneFilter[] = ['All', 'White', 'Brown'];

interface ShopPageProps {
  selectedCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  recentlyAddedIds: Record<string, boolean>;
  onSelectProduct: (product: Product) => void;
  onAddToBag: (product: Product, size: GarmentSize, color: string) => void;
  onBackHome: () => void;
}

export function ShopPage({
  selectedCategory,
  onSelectCategory,
  recentlyAddedIds,
  onSelectProduct,
  onAddToBag,
  onBackHome,
}: ShopPageProps) {
  const [toneFilter, setToneFilter] = useState<ToneFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesTone = toneFilter === 'All' || item.tone === toneFilter;
      const matchesQuery =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.colorwayLabel.toLowerCase().includes(query) ||
        item.fabric.toLowerCase().includes(query);
      return matchesCat && matchesTone && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, toneFilter, searchQuery, sortBy]);

  return (
    <section className="py-10 lg:py-16 bg-white flex-1">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Shop Page Header & Breadcrumb */}
        <div className="pb-8 border-b border-[#EAE2D7]">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D8CEC1] bg-[#FAF8F5] text-xs font-medium text-[#3E2516] hover:bg-[#3E2516] hover:border-[#3E2516] hover:text-white transition-colors duration-150 mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs text-[#7A5C48] mb-2">
                HOOK Complete Archive · White &amp; Brown
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#23140B]">
                Shop All Garments
              </h1>
            </div>
            <p className="text-xs text-[#7A5C48] tabular-nums">
              Showing {filteredProducts.length} of {PRODUCTS.length} pieces
            </p>
          </div>
        </div>

        {/* Filter & Search Controls */}
        <div className="py-6 border-b border-[#EAE2D7] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Category Tabs */}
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
                    onClick={() => onSelectCategory(category)}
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

            {/* White / Brown Tone Filter */}
            <div
              role="group"
              aria-label="Filter by color palette"
              className="inline-flex items-center p-1 bg-[#FAF8F5] border border-[#EAE2D7]"
            >
              {TONES.map((tone) => {
                const active = toneFilter === tone;
                return (
                  <button
                    key={tone}
                    type="button"
                    onClick={() => setToneFilter(tone)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#3E2516] text-white'
                        : 'text-[#5E3D28] hover:text-[#23140B]'
                    }`}
                  >
                    {tone === 'All' ? 'All Colors' : tone}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Sort */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial">
              <Search
                className="w-3.5 h-3.5 text-[#8C715E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pants, shirt, hoodie..."
                aria-label="Search shop garments"
                className="pl-8 pr-3 py-2 text-xs bg-white border border-[#E6DDD1] text-[#23140B] placeholder:text-[#9A8575] w-full sm:w-56 focus:outline-none focus:border-[#3E2516]"
              />
            </div>

            <select
              aria-label="Sort shop garments"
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

        {/* 12-Product Shop Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-2xl text-[#23140B]">
              No garments match your filters
            </p>
            <p className="mt-2 text-sm text-[#7A5C48]">
              Try resetting your category, color tone, or search query.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                setToneFilter('All');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 bg-[#3E2516] text-white text-xs font-medium hover:bg-[#23140B] transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isAdded={Boolean(recentlyAddedIds[product.id])}
                onSelectProduct={onSelectProduct}
                onAddToBag={onAddToBag}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
