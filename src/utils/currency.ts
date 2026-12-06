export type Currency = 'BRL' | 'USDT' | 'BTC';

export const EXCHANGE_RATES = {
  BRL: 1,
  USDT_IN_BRL: 5.8,
  BTC_IN_BRL: 560000,
} as const;

export function convertFromBrl(priceBrl: number, currency: Currency): number {
  if (currency === 'BRL') return priceBrl;
  if (currency === 'USDT') return priceBrl / EXCHANGE_RATES.USDT_IN_BRL;
  return priceBrl / EXCHANGE_RATES.BTC_IN_BRL;
}

export function formatPrice(priceBrl: number, currency: Currency): string {
  const value = convertFromBrl(priceBrl, currency);

  if (currency === 'BRL') {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  }

  if (currency === 'USDT') {
    return `${value.toFixed(2)} USDT`;
  }

  return `${value.toFixed(5)} BTC`;
}

export const CURRENCY_OPTIONS: { code: Currency; label: string }[] = [
  { code: 'BRL', label: 'BRL' },
  { code: 'USDT', label: 'USDT' },
  { code: 'BTC', label: 'BTC' },
];
