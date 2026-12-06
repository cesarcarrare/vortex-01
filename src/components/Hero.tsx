import { ArrowDownRight } from 'lucide-react';
import type { Product } from '../data/products';
import { formatPrice, type Currency } from '../utils/currency';

interface HeroProps {
  featuredProducts: Product[];
  currency: Currency;
  onInspectProduct: (product: Product) => void;
}

export function Hero({
  featuredProducts,
  currency,
  onInspectProduct,
}: HeroProps) {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[#0B0C0D] pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      <div
        className="pointer-events-none absolute inset-0 swiss-grid-bg opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 right-0 h-[420px] w-[42vw] max-w-[560px] bg-[#FA5F05] opacity-[0.12] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="brand-gradient-bar mb-8 h-1 w-full" aria-hidden="true" />

        <div className="max-w-[1180px]">
          <h1 className="text-[clamp(2.9rem,7.8vw,6.8rem)] font-bold leading-[0.94] tracking-[-0.045em] text-[#F6F6F6]">
            Hardware tátil para o próximo ciclo.
          </h1>

          <div className="mt-7 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-[54ch] text-[15px] leading-relaxed text-[#A1A1AA]">
              Curadoria independente de equipamentos de áudio, portáteis e relíquias
              restauradas em lotes curtos, com pagamento em reais, USDT e Bitcoin.
            </p>

            <a
              href="#catalogo"
              className="inline-flex shrink-0 items-center gap-2.5 bg-[#FA5F05] px-6 py-3.5 text-[15px] font-semibold text-[#0B0C0D] transition-colors duration-150 hover:bg-[#ff7426]"
            >
              <span>Explorar catálogo</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px border border-[#605D5B]/45 bg-[#605D5B]/45 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onInspectProduct(product)}
              className="group flex flex-col bg-[#0B0C0D] text-left transition-colors duration-200 hover:bg-[#131517]"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#F6F6F6]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-baseline justify-between gap-4 px-5 py-4">
                <div className="min-w-0">
                  <p className="font-mono text-[13px] text-[#A1A1AA] tabular-nums">
                    {product.code} / {product.lab}
                  </p>
                  <p className="mt-0.5 truncate text-[15px] font-semibold text-[#F6F6F6] transition-colors duration-150 group-hover:text-[#FA5F05]">
                    {product.name}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[14px] font-medium text-[#F6F6F6] tabular-nums">
                  {formatPrice(product.priceBrl, currency)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
