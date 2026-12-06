import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { CURRENCY_OPTIONS, type Currency } from '../utils/currency';

interface HeaderProps {
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({
  currency,
  onCurrencyChange,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0B0C0D]/92 backdrop-blur-md border-b border-[#605D5B]/35'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 sm:px-8">
        <a
          href="#topo"
          className="text-xl font-bold tracking-[-0.04em] text-[#F6F6F6] transition-opacity duration-150 hover:opacity-85"
        >
          VORTEX<span className="text-[#FA5F05]">.01</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          <a
            href="#catalogo"
            className="text-[15px] font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F6F6F6]"
          >
            Catálogo
          </a>
          <a
            href="#labs"
            className="text-[15px] font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F6F6F6]"
          >
            Labs curados
          </a>
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <div
            role="radiogroup"
            aria-label="Moeda de exibição"
            className="inline-flex border border-[#605D5B]/50 bg-[#131517] p-0.5"
          >
            {CURRENCY_OPTIONS.map((option) => {
              const active = currency === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onCurrencyChange(option.code)}
                  className={`px-2.5 py-1 font-mono text-[13px] font-medium tabular-nums transition-colors duration-150 ${
                    active
                      ? 'bg-[#FA5F05] text-[#0B0C0D]'
                      : 'text-[#A1A1AA] hover:text-[#F6F6F6]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Abrir carrinho"
            className="inline-flex items-center gap-2 border border-[#605D5B]/60 bg-[#131517] px-3 py-1.5 text-[14px] font-medium text-[#F6F6F6] transition-colors duration-150 hover:border-[#FA5F05] hover:text-[#FA5F05]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Carrinho</span>
            <span className="font-mono text-[13px] tabular-nums text-[#FA5F05]">
              {String(cartCount).padStart(2, '0')}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
