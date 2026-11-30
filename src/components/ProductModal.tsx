import { useEffect, useState } from 'react';
import { Check, Ruler, X } from 'lucide-react';
import { GarmentSize, Product } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, size: GarmentSize, color: string) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('M');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize('M');
      setSelectedColor(product.colors[0]?.name ?? product.colorwayLabel);
      setShowSizeGuide(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#23140B]/55 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white border border-[#E6DDD1] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product detail view"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-white/90 border border-[#E6DDD1] text-[#23140B] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Column: Product Studio Image */}
        <div className="bg-[#FAF8F5] aspect-[4/3] md:aspect-auto md:h-full overflow-hidden">
          <ProductImage
            src={product.image}
            alt={product.imageAlt}
            title={product.name}
            className={`w-full h-full object-cover ${product.imagePosition ?? 'object-center'}`}
          />
        </div>

        {/* Right Column: Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#7A5C48] mb-2">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.origin}</span>
              <span aria-hidden="true">·</span>
              <span>In Stock</span>
            </div>

            <h2
              id="modal-product-title"
              className="font-display text-3xl font-semibold text-[#23140B] leading-tight"
            >
              {product.name}
            </h2>

            <p className="mt-2 text-xl font-medium text-[#3E2516] tabular-nums">
              ৳{product.price.toLocaleString('en-US')} BDT
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#5E3D28]">
              {product.description}
            </p>

            {/* Colorway Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-[#5E3D28] mb-2.5">
                <span>Colorway: <strong className="font-semibold text-[#23140B]">{selectedColor}</strong></span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => {
                  const isActive = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      aria-label={`Select colorway ${color.name}`}
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 border text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#3E2516] bg-[#FAF8F5] text-[#23140B]'
                          : 'border-[#E6DDD1] bg-white text-[#5E3D28] hover:border-[#8B5E3C]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 border"
                        style={{ backgroundColor: color.hex, borderColor: color.borderHex }}
                        aria-hidden="true"
                      />
                      <span className="whitespace-nowrap">{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-[#5E3D28] mb-2.5">
                <span>Select Size</span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-[#3E2516] hover:underline cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showSizeGuide ? 'Hide Size Guide' : 'Size Guide'}</span>
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className={`h-10 text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#3E2516] border-[#3E2516] text-white'
                          : 'bg-white border-[#E6DDD1] text-[#23140B] hover:border-[#8B5E3C]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div className="mt-3 p-3 bg-[#FAF8F5] border border-[#EAE2D7] text-xs text-[#5E3D28]">
                  <p className="font-medium text-[#23140B] mb-1.5">Garment Chest Measurements</p>
                  <div className="grid grid-cols-5 gap-2 tabular-nums text-[11px]">
                    <div>XS: 36&Prime;</div>
                    <div>S: 38&Prime;</div>
                    <div>M: 40&Prime;</div>
                    <div>L: 42&Prime;</div>
                    <div>XL: 44&Prime;</div>
                  </div>
                </div>
              )}
            </div>

            {/* Material & Fit */}
            <div className="mt-6 pt-5 border-t border-[#EAE2D7] space-y-1.5 text-xs text-[#5E3D28]">
              <p>
                <span className="text-[#7A5C48]">Composition:</span> {product.fabric} ({product.gsm})
              </p>
              <p>
                <span className="text-[#7A5C48]">Fit:</span> {product.fitNotes}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#EAE2D7]">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, selectedSize, selectedColor);
                onClose();
              }}
              className="w-full py-3.5 px-6 bg-[#3E2516] text-white text-sm font-medium tracking-wide hover:bg-[#23140B] transition-colors duration-150 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">
                Add to Bag — ৳{product.price.toLocaleString('en-US')}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
