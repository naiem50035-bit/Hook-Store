import { Check, Plus, ShoppingBag } from 'lucide-react';
import { GarmentSize, Product } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  isAdded: boolean;
  onSelectProduct: (product: Product) => void;
  onAddToBag: (product: Product, size: GarmentSize, color: string) => void;
}

export function ProductCard({
  product,
  isAdded,
  onSelectProduct,
  onAddToBag,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col justify-between bg-white border border-[#EAE2D7] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBBBAE]">
      <div>
        {/* Studio Card Image */}
        <div className="relative aspect-[4/3] bg-[#FAF8F5] overflow-hidden">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            aria-label={`View details for ${product.name}`}
            className="w-full h-full block cursor-pointer text-left"
          >
            <ProductImage
              src={product.image}
              alt={product.imageAlt}
              title={product.name}
              className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                product.imagePosition ?? 'object-center'
              }`}
            />
          </button>
        </div>

        {/* Unboxed Metadata */}
        <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#7A5C48]">
          <span>
            {product.category} · {product.colorwayLabel}
          </span>
          {product.tag && (
            <span className="text-[#3E2516] font-medium">{product.tag}</span>
          )}
        </div>

        {/* Product Title & Price Baseline */}
        <div className="mt-1.5 flex items-baseline justify-between gap-4">
          <h3 className="text-base font-semibold text-[#23140B] leading-snug">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="text-left hover:text-[#6E442B] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>
          <span className="text-[15px] font-semibold text-[#23140B] tabular-nums shrink-0">
            ৳{product.price.toLocaleString('en-US')}
          </span>
        </div>

        {/* Colorway Swatches */}
        <div className="mt-3 flex items-center gap-2">
          {product.colors.map((color) => (
            <span
              key={color.name}
              title={color.name}
              className="w-3.5 h-3.5 rounded-full border"
              style={{ backgroundColor: color.hex, borderColor: color.borderHex }}
            />
          ))}
          <span className="text-xs text-[#8C715E] ml-1">{product.gsm}</span>
        </div>
      </div>

      {/* Fresh Card Action Row */}
      <div className="mt-5 pt-4 border-t border-[#F1EAE1] flex items-center gap-2.5">
        <button
          type="button"
          onClick={() =>
            onAddToBag(product, 'M', product.colors[0]?.name ?? product.colorwayLabel)
          }
          className={`flex-1 py-2.5 px-4 text-xs font-medium tracking-wide inline-flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer whitespace-nowrap active:scale-[0.98] ${
            isAdded
              ? 'bg-[#6E442B] text-white'
              : 'bg-[#3E2516] text-white hover:bg-[#23140B]'
          }`}
        >
          {isAdded ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Added to Cart</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add to Cart</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          aria-label={`Select size and details for ${product.name}`}
          className="py-2.5 px-3.5 bg-[#FAF8F5] border border-[#E2D8CB] text-[#3E2516] text-xs font-medium hover:border-[#3E2516] hover:bg-white transition-colors inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Size</span>
        </button>
      </div>
    </article>
  );
}
