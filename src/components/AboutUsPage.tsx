import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ProductImage } from './ProductImage';

interface AboutUsPageProps {
  onBackHome: () => void;
  onNavigateShop: () => void;
}

export function AboutUsPage({ onBackHome, onNavigateShop }: AboutUsPageProps) {
  return (
    <section className="py-10 lg:py-16 bg-white flex-1">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Header & Breadcrumb */}
        <div className="pb-8 border-b border-[#EAE2D7]">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D8CEC1] bg-[#FAF8F5] text-xs font-medium text-[#3E2516] hover:bg-[#3E2516] hover:border-[#3E2516] hover:text-white transition-colors duration-150 mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <p className="text-xs text-[#7A5C48] mb-2">
            Our Philosophy &amp; Studio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#23140B]">
            About Us
          </h1>
        </div>

        {/* 2-Column Editorial Story */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#23140B] leading-tight [text-wrap:balance]">
              Built around two enduring tones: unbleached white and roasted earth.
            </h2>

            <p className="mt-5 text-[15px] leading-[1.75] text-[#5E3D28]">
              HOOK began with a simple observation: the most worn pieces in any wardrobe are quiet,
              tactile garments that never compete for attention. By dedicating our entire studio
              exclusively to white and brown clothing, every pant, shirt, t-shirt, hoodie, and
              jacket is engineered to pair effortlessly together.
            </p>

            <p className="mt-4 text-[15px] leading-[1.75] text-[#5E3D28]">
              From our Dhaka flagship atelier to our partner mills, we work with heavyweight
              organic cotton, Belgian flax linen, and virgin merino twill—finishing every piece
              with natural horn and mother-of-pearl hardware.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onNavigateShop}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#3E2516] text-white text-sm font-medium tracking-wide hover:bg-[#23140B] transition-colors cursor-pointer"
              >
                <span>Explore the Shop</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[4/3] bg-[#FAF8F5] border border-[#EAE2D7] overflow-hidden">
            <ProductImage
              src="/src/assets/images/hero_hook_editorial_1796062080360.jpg"
              alt="HOOK studio look featuring white tailored blazer and dark espresso knitwear"
              title="HOOK White & Brown Atelier"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* 3 Core Principles */}
        <div className="mt-14 pt-12 border-t border-[#EAE2D7] grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#FAF8F5] border border-[#EAE2D7] p-6">
            <p className="text-xs font-medium text-[#7A5C48] tabular-nums mb-2">01</p>
            <h3 className="font-display text-2xl font-semibold text-[#23140B]">
              Purposeful Restraint
            </h3>
            <p className="mt-2.5 text-sm text-[#5E3D28] leading-relaxed">
              We release small, focused capsules instead of fast seasonal cycles—ensuring every
              silhouette earns its place in your daily rotation.
            </p>
          </div>

          <div className="bg-[#FAF8F5] border border-[#EAE2D7] p-6">
            <p className="text-xs font-medium text-[#7A5C48] tabular-nums mb-2">02</p>
            <h3 className="font-display text-2xl font-semibold text-[#23140B]">
              Natural Fibres Only
            </h3>
            <p className="mt-2.5 text-sm text-[#5E3D28] leading-relaxed">
              Every garment relies on breathable organic cotton, long-staple linen, and traceable
              wool selected for weight, drape, and longevity.
            </p>
          </div>

          <div className="bg-[#FAF8F5] border border-[#EAE2D7] p-6">
            <p className="text-xs font-medium text-[#7A5C48] tabular-nums mb-2">03</p>
            <h3 className="font-display text-2xl font-semibold text-[#23140B]">
              Crafted for Everyday
            </h3>
            <p className="mt-2.5 text-sm text-[#5E3D28] leading-relaxed">
              Clean pattern cutting, reinforced seams, and honest local service—from Dhaka express
              delivery to effortless 30-day exchanges.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
