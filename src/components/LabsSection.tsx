import { ArrowUpRight } from 'lucide-react';
import { LABS, PRODUCTS } from '../data/products';

interface LabsSectionProps {
  activeLab: string;
  onSelectLab: (labName: string) => void;
}

export function LabsSection({ activeLab, onSelectLab }: LabsSectionProps) {
  return (
    <section
      id="labs"
      className="border-t border-[#605D5B]/35 bg-[#0B0C0D] py-20"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#F6F6F6]">
            Labs independentes curados
          </h2>
          <p className="max-w-[52ch] text-[15px] text-[#A1A1AA]">
            Cada unidade vem diretamente de oficinas e micro-labs selecionados.
            Clique em um criador para filtrar suas peças no catálogo.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px border border-[#605D5B]/45 bg-[#605D5B]/45 md:grid-cols-2 lg:grid-cols-3">
          {LABS.map((lab) => {
            const count = PRODUCTS.filter((p) => p.lab === lab.name).length;
            const isSelected = activeLab === lab.name;
            return (
              <button
                key={lab.name}
                type="button"
                onClick={() => onSelectLab(lab.name)}
                className={`group flex flex-col justify-between p-6 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#1b1e21]'
                    : 'bg-[#0B0C0D] hover:bg-[#131517]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[13px] text-[#A1A1AA] tabular-nums">
                      {lab.origin}
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isSelected ? 'text-[#FA5F05]' : 'text-[#605D5B]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 text-[15px] font-semibold text-[#F6F6F6]">
                    {lab.name}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {lab.focus}
                  </p>
                </div>

                <p className="mt-6 font-mono text-[13px] text-[#FA5F05] tabular-nums">
                  {String(count).padStart(2, '0')}{' '}
                  {count === 1 ? 'unidade no catálogo' : 'unidades no catálogo'}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
