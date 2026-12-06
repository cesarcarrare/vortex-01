import { Plus } from 'lucide-react';
import type { Product } from '../data/products';
import { formatPrice, type Currency } from '../utils/currency';

interface ProductCardProps {
  product: Product;
  currency: Currency;
  onInspect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({
  product,
  currency,
  onInspect,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col bg-[#0B0C0D] transition-colors duration-200 hover:bg-[#131517]">
      <button
        type="button"
        onClick={() => onInspect(product)}
        className="block w-full text-left"
        aria-label={`Inspecionar ficha técnica de ${product.name}`}
      >
        <div className="relative aspect-square w-full overflow-hidden bg-[#F6F6F6]">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
              product.imageFit === 'contain'
                ? 'object-contain p-5'
                : 'object-cover'
            }`}
          />
        </div>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="font-mono text-[13px] text-[#A1A1AA] tabular-nums">
            <span>{product.code}</span>
            <span className="mx-1.5 text-[#605D5B]">/</span>
            <span>{product.lab}</span>
            <span className="mx-1.5 text-[#605D5B]">/</span>
            <span
              className={
                product.condition === 'Relic'
                  ? 'text-[#FA5F05]'
                  : 'text-[#F6F6F6]'
              }
            >
              {product.condition}
            </span>
          </p>

          <h3 className="mt-2 text-[15px] font-semibold text-[#F6F6F6]">
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="text-left transition-colors duration-150 hover:text-[#FA5F05]"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#A1A1AA]">
            {product.summary}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#605D5B]/30 pt-4">
          <span className="font-mono text-[15px] font-semibold text-[#F6F6F6] tabular-nums">
            {formatPrice(product.priceBrl, currency)}
          </span>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex items-center gap-1.5 bg-[#1b1e21] px-3 py-2 text-[13px] font-medium text-[#F6F6F6] transition-colors duration-150 hover:bg-[#FA5F05] hover:text-[#0B0C0D]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Adicionar</span>
          </button>
        </div>
      </div>
    </article>
  );
}
