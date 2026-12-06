import { useEffect, useState } from 'react';
import { Check, Copy, Minus, Plus, Trash2, X } from 'lucide-react';
import type { Product } from '../data/products';
import { formatPrice, type Currency } from '../utils/currency';

export interface CartItem {
  product: Product;
  quantity: number;
}

type PaymentMethod = 'PIX' | 'Cartão' | 'BTC' | 'USDT';
type BtcNetwork = 'Lightning' | 'On-Chain';
type UsdtNetwork = 'TRC-20' | 'ERC-20';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  currency: Currency;
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const SIMULATED_ADDRESSES = {
  PIX: '00020126580014BR.GOV.BCB.PIX0136vortex01-lab-pagamentos@vortex.io5204000053039865802BR5910VORTEX.01',
  BTC_LIGHTNING: 'lnbc1pvortex01hardware9x7q8m2k4j6h5g3f2d1s0a9p8o7i6u5y4t3r2e1w',
  BTC_ONCHAIN: 'bc1qvortex01x8k4m2n9p7q3r5t6y8u0i2o4p6a8s0d2f4',
  USDT_TRC20: 'TVortex01LabHardware9x7K4m2N8p5Q3r1T6y',
  USDT_ERC20: '0x71C9V0r7eX01aB4dE8f2C6a91b3F4D8e2A90c1E4',
} as const;

export function CartDrawer({
  isOpen,
  items,
  currency,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('PIX');
  const [btcNetwork, setBtcNetwork] = useState<BtcNetwork>('Lightning');
  const [usdtNetwork, setUsdtNetwork] = useState<UsdtNetwork>('TRC-20');
  const [copied, setCopied] = useState(false);
  const [orderProtocol, setOrderProtocol] = useState<{
    code: string;
    method: string;
    totalFormatted: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotalBrl = items.reduce(
    (sum, item) => sum + item.product.priceBrl * item.quantity,
    0
  );

  const activeAddress =
    paymentMethod === 'PIX'
      ? SIMULATED_ADDRESSES.PIX
      : paymentMethod === 'BTC'
        ? btcNetwork === 'Lightning'
          ? SIMULATED_ADDRESSES.BTC_LIGHTNING
          : SIMULATED_ADDRESSES.BTC_ONCHAIN
        : paymentMethod === 'USDT'
          ? usdtNetwork === 'TRC-20'
            ? SIMULATED_ADDRESSES.USDT_TRC20
            : SIMULATED_ADDRESSES.USDT_ERC20
          : '';

  const handleCopy = async () => {
    if (!activeAddress) return;
    try {
      await navigator.clipboard.writeText(activeAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleConfirmOrder = () => {
    const randomId = Math.floor(100000 + Math.random() * 900000);
    const methodDetail =
      paymentMethod === 'BTC'
        ? `BTC (${btcNetwork})`
        : paymentMethod === 'USDT'
          ? `USDT (${usdtNetwork})`
          : paymentMethod;

    const totalForMethod =
      paymentMethod === 'BTC'
        ? formatPrice(subtotalBrl, 'BTC')
        : paymentMethod === 'USDT'
          ? formatPrice(subtotalBrl, 'USDT')
          : formatPrice(subtotalBrl, currency);

    setOrderProtocol({
      code: `VX-${randomId}`,
      method: methodDetail,
      totalFormatted: totalForMethod,
    });
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B0C0D]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de compras"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#605D5B]/55 bg-[#0B0C0D]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#605D5B]/40 px-5 py-4">
          <h2 className="text-[15px] font-semibold text-[#F6F6F6]">
            Carrinho / Checkout simulado
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="p-1 text-[#A1A1AA] transition-colors duration-150 hover:text-[#F6F6F6]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {orderProtocol ? (
            <div className="border border-[#FA5F05]/60 bg-[#131517] p-5">
              <p className="font-mono text-[13px] text-[#FA5F05]">
                Pedido registrado em modo MVP
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#F6F6F6]">
                Protocolo {orderProtocol.code}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#A1A1AA]">
                Simulação concluída sem cobrança real. O fluxo de reserva e
                conversão foi validado com sucesso.
              </p>

              <dl className="mt-5 divide-y divide-[#605D5B]/30 border-y border-[#605D5B]/30 text-[13px]">
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#A1A1AA]">Método</dt>
                  <dd className="font-mono text-[#F6F6F6]">
                    {orderProtocol.method}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[#A1A1AA]">Total</dt>
                  <dd className="font-mono text-[#F6F6F6] tabular-nums">
                    {orderProtocol.totalFormatted}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  setOrderProtocol(null);
                  onClose();
                }}
                className="mt-5 w-full bg-[#FA5F05] py-3 text-[14px] font-semibold text-[#0B0C0D] transition-colors duration-150 hover:bg-[#ff7426]"
              >
                Voltar ao catálogo
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-[15px] font-medium text-[#F6F6F6]">
                Nenhuma unidade selecionada.
              </p>
              <p className="mt-1.5 text-[13px] text-[#A1A1AA]">
                Adicione equipamentos do catálogo para testar o checkout em BRL,
                USDT ou BTC.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-[#605D5B]/35 border-b border-[#605D5B]/35">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                    <div className="h-16 w-16 shrink-0 overflow-hidden bg-[#F6F6F6]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate text-[14px] font-semibold text-[#F6F6F6]">
                          {product.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remover ${product.name}`}
                          className="text-[#A1A1AA] transition-colors duration-150 hover:text-[#FA5F05]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-0.5 font-mono text-[13px] text-[#A1A1AA] tabular-nums">
                        {formatPrice(product.priceBrl * quantity, currency)}
                      </p>
                      <div className="mt-2.5 inline-flex items-center border border-[#605D5B]/50 bg-[#131517]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          aria-label="Diminuir quantidade"
                          className="px-2.5 py-1 text-[#A1A1AA] transition-colors duration-150 hover:text-[#F6F6F6]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-2.5 font-mono text-[13px] text-[#F6F6F6] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          aria-label="Aumentar quantidade"
                          className="px-2.5 py-1 text-[#A1A1AA] transition-colors duration-150 hover:text-[#F6F6F6]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Pagamento */}
              <div>
                <p className="mb-2.5 text-[13px] font-medium text-[#A1A1AA]">
                  Forma de pagamento
                </p>
                <div
                  role="radiogroup"
                  aria-label="Escolher forma de pagamento"
                  className="grid grid-cols-4 border border-[#605D5B]/50 bg-[#131517]"
                >
                  {(['PIX', 'Cartão', 'BTC', 'USDT'] as PaymentMethod[]).map(
                    (method) => {
                      const active = paymentMethod === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => {
                            setPaymentMethod(method);
                            setCopied(false);
                          }}
                          className={`py-2.5 font-mono text-[13px] font-medium transition-colors duration-150 ${
                            active
                              ? 'bg-[#FA5F05] text-[#0B0C0D]'
                              : 'text-[#A1A1AA] hover:text-[#F6F6F6]'
                          }`}
                        >
                          {method}
                        </button>
                      );
                    }
                  )}
                </div>

                {paymentMethod === 'BTC' && (
                  <div className="mt-4 border border-[#605D5B]/40 bg-[#131517] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] text-[#A1A1AA]">
                        Rede Bitcoin
                      </span>
                      <div className="inline-flex border border-[#605D5B]/50 bg-[#0B0C0D]">
                        {(['Lightning', 'On-Chain'] as BtcNetwork[]).map(
                          (net) => (
                            <button
                              key={net}
                              type="button"
                              onClick={() => setBtcNetwork(net)}
                              className={`px-2.5 py-1 font-mono text-[12px] transition-colors duration-150 ${
                                btcNetwork === net
                                  ? 'bg-[#333F48] text-[#F6F6F6]'
                                  : 'text-[#A1A1AA]'
                              }`}
                            >
                              {net}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                    <p className="mt-3 font-mono text-[15px] font-semibold text-[#FA5F05] tabular-nums">
                      {formatPrice(subtotalBrl, 'BTC')}
                    </p>
                    <div className="mt-2.5 flex items-center gap-2 border border-[#605D5B]/40 bg-[#0B0C0D] px-3 py-2">
                      <code className="flex-1 truncate font-mono text-[12px] text-[#F6F6F6]">
                        {activeAddress}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 font-mono text-[12px] text-[#FA5F05]"
                      >
                        {copied ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{copied ? 'Copiado' : 'Copiar'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {paymentMethod === 'USDT' && (
                  <div className="mt-4 border border-[#605D5B]/40 bg-[#131517] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] text-[#A1A1AA]">
                        Rede USDT
                      </span>
                      <div className="inline-flex border border-[#605D5B]/50 bg-[#0B0C0D]">
                        {(['TRC-20', 'ERC-20'] as UsdtNetwork[]).map((net) => (
                          <button
                            key={net}
                            type="button"
                            onClick={() => setUsdtNetwork(net)}
                            className={`px-2.5 py-1 font-mono text-[12px] transition-colors duration-150 ${
                              usdtNetwork === net
                                ? 'bg-[#333F48] text-[#F6F6F6]'
                                : 'text-[#A1A1AA]'
                            }`}
                          >
                            {net}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 font-mono text-[15px] font-semibold text-[#FA5F05] tabular-nums">
                      {formatPrice(subtotalBrl, 'USDT')}
                    </p>
                    <div className="mt-2.5 flex items-center gap-2 border border-[#605D5B]/40 bg-[#0B0C0D] px-3 py-2">
                      <code className="flex-1 truncate font-mono text-[12px] text-[#F6F6F6]">
                        {activeAddress}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 font-mono text-[12px] text-[#FA5F05]"
                      >
                        {copied ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{copied ? 'Copiado' : 'Copiar'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {paymentMethod === 'PIX' && (
                  <div className="mt-4 border border-[#605D5B]/40 bg-[#131517] p-4">
                    <p className="text-[13px] text-[#A1A1AA]">
                      Código PIX copia e cola (ambiente simulado)
                    </p>
                    <div className="mt-2.5 flex items-center gap-2 border border-[#605D5B]/40 bg-[#0B0C0D] px-3 py-2">
                      <code className="flex-1 truncate font-mono text-[12px] text-[#F6F6F6]">
                        {activeAddress}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 font-mono text-[12px] text-[#FA5F05]"
                      >
                        {copied ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{copied ? 'Copiado' : 'Copiar'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {paymentMethod === 'Cartão' && (
                  <div className="mt-4 border border-[#605D5B]/40 bg-[#131517] p-4 text-[13px] text-[#A1A1AA]">
                    Parcelamento simulado em até{' '}
                    <span className="font-mono text-[#F6F6F6] tabular-nums">
                      12x de {formatPrice(subtotalBrl / 12, 'BRL')}
                    </span>{' '}
                    sem juros.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {!orderProtocol && items.length > 0 && (
          <div className="border-t border-[#605D5B]/40 bg-[#131517] p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-[14px] text-[#A1A1AA]">Total</span>
              <div className="text-right">
                <p className="font-mono text-xl font-semibold text-[#F6F6F6] tabular-nums">
                  {formatPrice(subtotalBrl, currency)}
                </p>
                <p className="font-mono text-[12px] text-[#A1A1AA] tabular-nums">
                  {formatPrice(subtotalBrl, 'USDT')} /{' '}
                  {formatPrice(subtotalBrl, 'BTC')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmOrder}
              className="mt-4 w-full bg-[#FA5F05] py-3.5 text-[15px] font-semibold text-[#0B0C0D] transition-colors duration-150 hover:bg-[#ff7426]"
            >
              Confirmar pedido ({paymentMethod})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
