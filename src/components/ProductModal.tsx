import { useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import type { Product } from '../data/products';
import { formatPrice, type Currency } from '../utils/currency';

interface ProductModalProps {
  product: Product | null;
  currency: Currency;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductModal({
  product,
  currency,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0C0D]/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#605D5B]/60 bg-[#0B0C0D]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#605D5B]/40 px-5 py-3.5 sm:px-6">
          <span className="font-mono text-[13px] text-[#A1A1AA] tabular-nums">
            Ficha técnica / {product.code} / {product.lab}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar ficha técnica"
            className="p-1 text-[#A1A1AA] transition-colors duration-150 hover:text-[#F6F6F6]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="flex items-center justify-center bg-[#F6F6F6] p-6 md:col-span-5">
            <img
              src={product.image}
              alt={product.name}
              className="max-h-[380px] w-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-between p-6 md:col-span-7">
            <div>
              <p className="font-mono text-[13px] text-[#A1A1AA] tabular-nums">
                {product.category} / Condição:{' '}
                <span
                  className={
                    product.condition === 'Relic'
                      ? 'text-[#FA5F05]'
                      : 'text-[#F6F6F6]'
                  }
                >
                  {product.condition}
                </span>{' '}
                / Estoque: {String(product.stock).padStart(2, '0')} un.
              </p>

              <h2
                id="modal-product-title"
                className="mt-2 text-2xl font-bold tracking-[-0.03em] text-[#F6F6F6]"
              >
                {product.name}
              </h2>

              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                {product.description}
              </p>

              <dl className="mt-6 divide-y divide-[#605D5B]/30 border-y border-[#605D5B]/30">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-12 gap-3 py-2.5 text-[13px]"
                  >
                    <dt className="col-span-4 font-medium text-[#A1A1AA]">
                      {spec.label}
                    </dt>
                    <dd className="col-span-8 text-[#F6F6F6]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-2xl font-semibold text-[#F6F6F6] tabular-nums">
                  {formatPrice(product.priceBrl, currency)}
                </p>
                <p className="mt-1 font-mono text-[13px] text-[#A1A1AA] tabular-nums">
                  {currency !== 'BRL' && `${formatPrice(product.priceBrl, 'BRL')} · `}
                  {currency !== 'USDT' && `${formatPrice(product.priceBrl, 'USDT')} · `}
                  {currency !== 'BTC' && formatPrice(product.priceBrl, 'BTC')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#FA5F05] px-6 py-3 text-[15px] font-semibold text-[#0B0C0D] transition-colors duration-150 hover:bg-[#ff7426]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Adicionar ao carrinho</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
