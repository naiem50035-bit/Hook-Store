import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PRODUCTS, Product } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface HeroShowcaseAnimationProps {
  onSelectProduct: (product: Product) => void;
}

const SHOWCASE_PRODUCTS = PRODUCTS.slice(0, 5);

export function HeroShowcaseAnimation({ onSelectProduct }: HeroShowcaseAnimationProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_PRODUCTS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentProduct = SHOWCASE_PRODUCTS[activeIndex] ?? SHOWCASE_PRODUCTS[0];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-full min-h-[380px] lg:min-h-[520px] bg-[#FAF8F5] border border-[#EAE2D7] overflow-hidden flex flex-col justify-between p-5 sm:p-8"
    >
      {/* Subtle Kinetic Architectural Ring Geometry */}
      <motion.svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="absolute -right-24 -top-24 w-[420px] h-[420px] text-[#E6DDD1] pointer-events-none opacity-80"
      >
        <circle cx="200" cy="200" r="185" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6 10" />
        <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="0.75" />
      </motion.svg>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-12 bottom-16 w-48 h-48 rounded-full border border-[#E6DDD1] pointer-events-none opacity-65"
      />

      {/* Top Editorial Caption */}
      <div className="relative z-10 flex items-center justify-between text-xs text-[#7A5C48]">
        <span className="font-medium text-[#3E2516]">HOOK Capsule Showcase</span>
        <span className="tabular-nums">
          0{activeIndex + 1} / 0{SHOWCASE_PRODUCTS.length}
        </span>
      </div>

      {/* Animated Centerpiece Garment Frame */}
      <div className="relative z-10 my-6 flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.button
            key={currentProduct.id}
            type="button"
            onClick={() => onSelectProduct(currentProduct)}
            aria-label={`Inspect ${currentProduct.name}`}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.97 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="group relative w-full max-w-[440px] aspect-[4/3] bg-white border border-[#E2D8CB] p-2.5 shadow-sm cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3E2516]"
          >
            <div className="w-full h-full overflow-hidden bg-[#FAF8F5]">
              <motion.div
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full"
              >
                <ProductImage
                  src={currentProduct.image}
                  alt={currentProduct.imageAlt}
                  title={currentProduct.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </motion.button>
        </AnimatePresence>
      </div>

      {/* Bottom Interactive Look Info & Progress Bars */}
      <div className="relative z-10 pt-4 border-t border-[#E6DDD1]">
        <div className="flex items-baseline justify-between gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProduct.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="min-w-0"
            >
              <p className="text-xs text-[#7A5C48] truncate">
                {currentProduct.category} · {currentProduct.colorwayLabel}
              </p>
              <button
                type="button"
                onClick={() => onSelectProduct(currentProduct)}
                className="font-display text-2xl font-semibold text-[#23140B] hover:text-[#6E442B] transition-colors truncate block cursor-pointer"
              >
                {currentProduct.name}
              </button>
            </motion.div>
          </AnimatePresence>

          <span className="text-sm font-semibold text-[#3E2516] tabular-nums shrink-0">
            ৳{currentProduct.price.toLocaleString('en-US')}
          </span>
        </div>

        {/* Minimalist Animated Step Indicators */}
        <div className="mt-4 grid grid-cols-5 gap-2" role="tablist" aria-label="Showcase pieces">
          {SHOWCASE_PRODUCTS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${item.name}`}
                onClick={() => setActiveIndex(idx)}
                className="py-1.5 cursor-pointer group"
              >
                <span className="block h-[2px] w-full bg-[#E2D8CB] overflow-hidden">
                  {active ? (
                    <motion.span
                      key={`bar-${activeIndex}-${isPaused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPaused ? 1 : 1 }}
                      transition={{ duration: isPaused ? 0.2 : 3.6, ease: 'linear' }}
                      className="block h-full w-full bg-[#3E2516] origin-left"
                    />
                  ) : (
                    <span className="block h-full w-0 bg-[#8B5E3C] group-hover:w-full transition-all duration-200" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
