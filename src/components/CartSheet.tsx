import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import { BRAND, buildWhatsAppUrl, formatBRL } from '../data/brand';
import type { CartItem, FulfillmentType, OrderRecord } from '../types/app';

interface CartSheetProps {
  isOpen: boolean;
  cart: CartItem[];
  total: number;
  defaultName: string;
  onClose: () => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onFinalize: (order: OrderRecord) => void;
}

const PAYMENT_OPTIONS = ['Pix', 'Cartão na entrega/mesa', 'Dinheiro'];

export function CartSheet({
  isOpen,
  cart,
  total,
  defaultName,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onFinalize,
}: CartSheetProps) {
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('mesa');
  const [customerName, setCustomerName] = useState(
    defaultName === 'Visitante' ? '' : defaultName
  );
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0]);
  const [notes, setNotes] = useState('');

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (customerName.trim().length < 2) {
      toast.error('Informe seu nome para finalizar o pedido.');
      return;
    }

    if (fulfillment === 'entrega' && address.trim().length < 5) {
      toast.error('Informe o endereço para entrega.');
      return;
    }

    const order: OrderRecord = {
      id: `UTP-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toISOString(),
      items: cart,
      total,
      fulfillment,
      customerName: customerName.trim(),
      address: fulfillment === 'entrega' ? address.trim() : undefined,
      notes: notes.trim() || undefined,
      paymentMethod,
      status: 'enviado',
    };

    const itemsText = order.items.map(
      (entry) =>
        `• ${entry.quantity}x ${entry.item.name} — ${formatBRL(
          entry.item.price * entry.quantity
        )}`
    );

    const fulfillmentLine =
      fulfillment === 'entrega'
        ? `Entrega: ${order.address}`
        : fulfillment === 'retirada'
          ? 'Retirada no balcão'
          : 'Consumo na mesa';

    const message = [
      `Olá! Quero finalizar meu pedido *${order.id}* no *${BRAND.name}*:`,
      '',
      ...itemsText,
      '',
      `*Total: ${formatBRL(order.total)}*`,
      fulfillmentLine,
      `Cliente: ${order.customerName}`,
      `Pagamento: ${order.paymentMethod}`,
      order.notes ? `Observações: ${order.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = buildWhatsAppUrl(message);
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    onFinalize(order);
    setNotes('');
    toast.success('Pedido registrado! Finalize o envio no WhatsApp.');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Resumo do pedido"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[480px] max-h-[88dvh] bg-background rounded-t-[32px] flex flex-col overflow-hidden card-shadow-strong"
          >
            {/* Drag Handle */}
            <div className="pt-3 pb-1 flex justify-center shrink-0">
              <span className="w-11 h-1.5 rounded-full bg-surface-strong" />
            </div>

            {/* Header */}
            <div className="px-5 py-3 flex items-center justify-between border-b border-border shrink-0">
              <h2 className="font-display text-2xl font-bold text-foreground">
                Seu pedido
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar carrinho"
                className="w-10 h-10 rounded-full bg-surface text-foreground flex items-center justify-center active:scale-95 transition-transform"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
              {cart.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="font-display text-xl font-bold text-foreground">
                    Carrinho vazio
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Adicione pizzas, churrasco ou acesso ao espaço kids no cardápio.
                  </p>
                </div>
              ) : (
                <form id="checkout-form" onSubmit={handleCheckout} className="space-y-5">
                  {/* Items */}
                  <div className="space-y-3">
                    {cart.map(({ item, quantity }) => (
                      <div
                        key={item.id}
                        className="bg-card rounded-2xl p-3 card-shadow flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-bold text-foreground truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs text-muted-foreground tabular-nums mt-0.5">
                            {formatBRL(item.price * quantity)}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Diminuir ${item.name}`}
                            className="w-9 h-9 rounded-xl bg-surface text-foreground flex items-center justify-center"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Aumentar ${item.name}`}
                            className="w-9 h-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remover ${item.name}`}
                            className="w-9 h-9 rounded-xl text-muted-foreground hover:text-primary flex items-center justify-center ml-0.5"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Fulfillment Type */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-foreground">
                      Como deseja receber?
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'mesa', label: 'Na mesa' },
                          { id: 'retirada', label: 'Retirada' },
                          { id: 'entrega', label: 'Entrega' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setFulfillment(opt.id)}
                          className={`min-h-[44px] rounded-xl text-xs font-bold transition-all ${
                            fulfillment === opt.id
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-surface text-foreground hover:bg-surface-strong'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="space-y-3">
                    <div>
                      <label
                        htmlFor="checkout-name"
                        className="block text-xs font-semibold text-foreground mb-1.5"
                      >
                        Seu nome
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Como podemos te chamar?"
                        className="w-full min-h-[48px] rounded-2xl bg-card border border-border px-4 text-sm text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>

                    {fulfillment === 'entrega' && (
                      <div>
                        <label
                          htmlFor="checkout-address"
                          className="block text-xs font-semibold text-foreground mb-1.5"
                        >
                          Endereço completo
                        </label>
                        <input
                          id="checkout-address"
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Rua, número e bairro"
                          className="w-full min-h-[48px] rounded-2xl bg-card border border-border px-4 text-sm text-foreground focus:outline-none focus:border-primary"
                        />
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="checkout-payment"
                        className="block text-xs font-semibold text-foreground mb-1.5"
                      >
                        Forma de pagamento
                      </label>
                      <select
                        id="checkout-payment"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-full min-h-[48px] rounded-2xl bg-card border border-border px-4 text-sm text-foreground focus:outline-none focus:border-primary"
                      >
                        {PAYMENT_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-notes"
                        className="block text-xs font-semibold text-foreground mb-1.5"
                      >
                        Observações (opcional)
                      </label>
                      <input
                        id="checkout-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Ex.: sem cebola, ponto da carne bem passado"
                        className="w-full min-h-[48px] rounded-2xl bg-card border border-border px-4 text-sm text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Pinned Checkout Footer */}
            {cart.length > 0 && (
              <div className="px-5 pt-3 pb-6 bg-card border-t border-border space-y-3 pb-safe shrink-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">
                    Total do pedido
                  </span>
                  <span className="font-display text-2xl font-extrabold text-foreground tabular-nums">
                    {formatBRL(total)}
                  </span>
                </div>
                <button
                  type="submit"
                  form="checkout-form"
                  className="w-full min-h-[52px] rounded-2xl bg-primary text-primary-foreground text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-primary-hover active:scale-[0.98] transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Finalizar pelo WhatsApp</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
