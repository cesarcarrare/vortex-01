export function Footer() {
  return (
    <footer className="border-t border-[#605D5B]/35 bg-[#0B0C0D] py-12">
      <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-6 px-4 sm:px-8 md:flex-row md:items-end">
        <div>
          <p className="text-xl font-bold tracking-[-0.04em] text-[#F6F6F6]">
            VORTEX<span className="text-[#FA5F05]">.01</span>
          </p>
          <p className="mt-2 max-w-[46ch] text-[13px] leading-relaxed text-[#A1A1AA]">
            Protótipo navegável de loja-conceito para hardware independente.
            Preços em reais com conversão de referência para USDT e BTC.
          </p>
        </div>

        <div className="font-mono text-[13px] text-[#A1A1AA] tabular-nums">
          PIX / Cartão / BTC / USDT · 2026
        </div>
      </div>
    </footer>
  );
}
