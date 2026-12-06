import { RotateCcw } from 'lucide-react';
import type { Product, ProductCategory, ProductCondition } from '../data/products';
import { CURRENCY_OPTIONS, type Currency } from '../utils/currency';

export type CategoryFilter = 'Todos' | ProductCategory;
export type ConditionFilter = 'Todas' | ProductCondition;

interface HardwareFilterDeckProps {
  products: Product[];
  filteredCount: number;
  category: CategoryFilter;
  onCategoryChange: (value: CategoryFilter) => void;
  condition: ConditionFilter;
  onConditionChange: (value: ConditionFilter) => void;
  lab: string;
  onLabChange: (value: string) => void;
  labs: string[];
  currency: Currency;
  onCurrencyChange: (value: Currency) => void;
  onReset: () => void;
}

const CATEGORIES: CategoryFilter[] = ['Todos', 'Áudio', 'Portáteis', 'Wearables'];
const CONDITIONS: { value: ConditionFilter; label: string }[] = [
  { value: 'Todas', label: 'Todas' },
  { value: 'Mint', label: 'Mint (Lab)' },
  { value: 'Relic', label: 'Relic (Field)' },
];

export function HardwareFilterDeck({
  products,
  filteredCount,
  category,
  onCategoryChange,
  condition,
  onConditionChange,
  lab,
  onLabChange,
  labs,
  currency,
  onCurrencyChange,
  onReset,
}: HardwareFilterDeckProps) {
  const hasActiveFilter =
    category !== 'Todos' || condition !== 'Todas' || lab !== 'Todos';

  const countByCategory = (cat: CategoryFilter) => {
    const base = products.filter((item) => {
      const matchCond = condition === 'Todas' || item.condition === condition;
      const matchLab = lab === 'Todos' || item.lab === lab;
      return matchCond && matchLab;
    });
    if (cat === 'Todos') return base.length;
    return base.filter((item) => item.category === cat).length;
  };

  const countByCondition = (cond: ConditionFilter) => {
    const base = products.filter((item) => {
      const matchCat = category === 'Todos' || item.category === category;
      const matchLab = lab === 'Todos' || item.lab === lab;
      return matchCat && matchLab;
    });
    if (cond === 'Todas') return base.length;
    return base.filter((item) => item.condition === cond).length;
  };

  return (
    <div className="border border-[#605D5B]/45 bg-[#131517]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#605D5B]/35 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <span
            className="h-2.5 w-2.5 bg-[#FA5F05]"
            aria-hidden="true"
          />
          <span className="font-mono text-[13px] font-medium text-[#F6F6F6] tabular-nums">
            Painel de seleção / {String(filteredCount).padStart(2, '0')} de{' '}
            {String(products.length).padStart(2, '0')} unidades
          </span>
        </div>

        <div className="flex items-center gap-4">
          {hasActiveFilter && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 font-mono text-[13px] text-[#FA5F05] transition-opacity duration-150 hover:opacity-80"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Limpar filtros</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 divide-y divide-[#605D5B]/35 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Categoria */}
        <div className="p-4 sm:px-6 lg:col-span-5">
          <p className="mb-2.5 text-[13px] font-medium text-[#A1A1AA]">
            Categoria
          </p>
          <div
            role="radiogroup"
            aria-label="Filtrar por categoria"
            className="grid grid-cols-2 border border-[#605D5B]/50 bg-[#0B0C0D] sm:grid-cols-4"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              const count = countByCategory(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 text-[13px] font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-[#FA5F05] text-[#0B0C0D]'
                      : 'text-[#F6F6F6] hover:bg-[#1b1e21]'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`font-mono text-[13px] tabular-nums ${
                      active ? 'text-[#0B0C0D]/80' : 'text-[#A1A1AA]'
                    }`}
                  >
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Condição */}
        <div className="p-4 sm:px-6 lg:col-span-3">
          <p className="mb-2.5 text-[13px] font-medium text-[#A1A1AA]">
            Condição do hardware
          </p>
          <div
            role="radiogroup"
            aria-label="Filtrar por condição"
            className="grid grid-cols-3 border border-[#605D5B]/50 bg-[#0B0C0D]"
          >
            {CONDITIONS.map((item) => {
              const active = condition === item.value;
              const count = countByCondition(item.value);
              return (
                <button
                  key={item.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onConditionChange(item.value)}
                  className={`flex flex-col items-start px-2.5 py-2 text-left transition-colors duration-150 ${
                    active
                      ? 'bg-[#333F48] text-[#F6F6F6]'
                      : 'text-[#A1A1AA] hover:bg-[#1b1e21] hover:text-[#F6F6F6]'
                  }`}
                >
                  <span className="text-[13px] font-medium leading-tight">
                    {item.value === 'Todas' ? 'Todas' : item.value}
                  </span>
                  <span
                    className={`mt-0.5 font-mono text-[13px] tabular-nums ${
                      active ? 'text-[#FA5F05]' : 'text-[#605D5B]'
                    }`}
                  >
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lab */}
        <div className="p-4 sm:px-6 lg:col-span-2">
          <label
            htmlFor="lab-filter-select"
            className="mb-2.5 block text-[13px] font-medium text-[#A1A1AA]"
          >
            Lab / Criador
          </label>
          <select
            id="lab-filter-select"
            value={lab}
            onChange={(e) => onLabChange(e.target.value)}
            className="h-[46px] w-full border border-[#605D5B]/50 bg-[#0B0C0D] px-3 text-[13px] font-medium text-[#F6F6F6] outline-none transition-colors duration-150 focus:border-[#FA5F05]"
          >
            <option value="Todos">Todos os labs</option>
            {labs.map((labName) => (
              <option key={labName} value={labName}>
                {labName}
              </option>
            ))}
          </select>
        </div>

        {/* Moeda */}
        <div className="p-4 sm:px-6 lg:col-span-2">
          <p className="mb-2.5 text-[13px] font-medium text-[#A1A1AA]">
            Moeda ativa
          </p>
          <div
            role="radiogroup"
            aria-label="Selecionar moeda no painel"
            className="grid h-[46px] grid-cols-3 border border-[#605D5B]/50 bg-[#0B0C0D]"
          >
            {CURRENCY_OPTIONS.map((opt) => {
              const active = currency === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onCurrencyChange(opt.code)}
                  className={`font-mono text-[13px] font-medium tabular-nums transition-colors duration-150 ${
                    active
                      ? 'bg-[#FA5F05] text-[#0B0C0D]'
                      : 'text-[#A1A1AA] hover:bg-[#1b1e21] hover:text-[#F6F6F6]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
