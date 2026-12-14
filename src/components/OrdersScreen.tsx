import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MessageCircle, RotateCcw, ShoppingBag, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { BRAND, buildWhatsAppUrl, formatBRL } from '../data/brand';
import type { OrderRecord, ReservationRecord } from '../types/app';
import { AppHeader } from './AppHeader';

interface OrdersScreenProps {
  initialSection?: 'pedidos' | 'reservas';
  userName: string;
  orders: OrderRecord[];
  reservations: ReservationRecord[];
  onAddReservation: (res: ReservationRecord) => void;
  onRemoveReservation: (id: string) => void;
  onRepeatOrder: (order: OrderRecord) => void;
  onBack: () => void;
  onGoToMenu: () => void;
}

export function OrdersScreen({
  initialSection = 'pedidos',
  userName,
  orders,
  reservations,
  onAddReservation,
  onRemoveReservation,
  onRepeatOrder,
  onBack,
  onGoToMenu,
}: OrdersScreenProps) {
  const [section, setSection] = useState<'pedidos' | 'reservas'>(initialSection);

  // Reservation form state
  const [resName, setResName] = useState(
    userName === 'Visitante' ? '' : userName
  );
  const [resDate, setResDate] = useState('');
  const [resTime, setResTime] = useState('19:30');
  const [resGuests, setResGuests] = useState(4);
  const [resKids, setResKids] = useState(1);
  const [resNotes, setResNotes] = useState('');

  const handleSaveReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (resName.trim().length < 2) {
      toast.error('Informe seu nome para reservar.');
      return;
    }
    if (!resDate) {
      toast.error('Escolha a data da reserva.');
      return;
    }

    const record: ReservationRecord = {
      id: `RES-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toISOString(),
      name: resName.trim(),
      date: resDate,
      time: resTime,
      guests: resGuests,
      kidsCount: resKids,
      notes: resNotes.trim() || undefined,
    };

    onAddReservation(record);
    toast.success('Reserva salva! Confirme pelo WhatsApp.');

    const msg = [
      `Olá! Gostaria de confirmar uma reserva no *${BRAND.name}*.`,
      `Nome: ${record.name}`,
      `Data: ${record.date} às ${record.time}`,
      `Adultos: ${record.guests} · Crianças: ${record.kidsCount}`,
      record.notes ? `Observação: ${record.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    setResNotes('');
  };

  const formatOrderDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  };

  const buildOrderWhatsApp = (order: OrderRecord) => {
    const lines = order.items.map(
      (entry) =>
        `• ${entry.quantity}x ${entry.item.name} (${formatBRL(
          entry.item.price * entry.quantity
        )})`
    );
    const fulfillmentLabel =
      order.fulfillment === 'entrega'
        ? `Entrega: ${order.address || '-'}`
        : order.fulfillment === 'retirada'
          ? 'Retirada no balcão'
          : 'Consumo na mesa';

    const message = [
      `Olá! Reenviando o pedido *${order.id}* no *${BRAND.name}*:`,
      '',
      ...lines,
      '',
      `Total: *${formatBRL(order.total)}*`,
      fulfillmentLabel,
      `Cliente: ${order.customerName}`,
      `Pagamento: ${order.paymentMethod}`,
      order.notes ? `Obs: ${order.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return buildWhatsAppUrl(message);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-[100dvh] bg-background pb-28"
    >
      <AppHeader title="Pedidos e Reservas" onBack={onBack} />

      <main className="px-4 pt-5 space-y-5">
        {/* Segmented Control */}
        <div
          className="grid grid-cols-2 p-1 rounded-2xl bg-surface"
          role="tablist"
          aria-label="Alternar entre pedidos e reservas"
        >
          <button
            type="button"
            role="tab"
            aria-selected={section === 'pedidos'}
            onClick={() => setSection('pedidos')}
            className={`min-h-[44px] rounded-xl text-sm font-semibold transition-all ${
              section === 'pedidos'
                ? 'bg-card text-foreground card-shadow'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Pedidos ({orders.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={section === 'reservas'}
            onClick={() => setSection('reservas')}
            className={`min-h-[44px] rounded-xl text-sm font-semibold transition-all ${
              section === 'reservas'
                ? 'bg-card text-foreground card-shadow'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Reservas ({reservations.length})
          </button>
        </div>

        {section === 'pedidos' ? (
          orders.length === 0 ? (
            <div className="bg-card rounded-3xl p-8 text-center card-shadow space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-surface flex items-center justify-center text-muted-foreground">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-foreground">
                  Nenhum pedido ainda
                </h1>
                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                  Monte seu pedido no cardápio e envie direto para o nosso WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={onGoToMenu}
                className="w-full min-h-[48px] rounded-2xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary-hover active:scale-[0.98] transition-all"
              >
                Abrir cardápio
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <article
                  key={order.id}
                  className="bg-card rounded-3xl p-4 card-shadow space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground tabular-nums">
                        {order.id} · {formatOrderDate(order.createdAt)}
                      </p>
                      <h3 className="font-display text-lg font-bold text-foreground mt-0.5">
                        {order.customerName}
                      </h3>
                    </div>
                    <span className="text-base font-bold text-primary tabular-nums">
                      {formatBRL(order.total)}
                    </span>
                  </div>

                  <ul className="space-y-1 text-xs text-muted-foreground border-y border-border py-2.5">
                    {order.items.map((entry) => (
                      <li
                        key={entry.item.id}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="text-foreground font-medium">
                          {entry.quantity}x {entry.item.name}
                        </span>
                        <span className="tabular-nums">
                          {formatBRL(entry.item.price * entry.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs text-muted-foreground">
                    {order.fulfillment === 'entrega'
                      ? `Entrega · ${order.address || 'Endereço informado'}`
                      : order.fulfillment === 'retirada'
                        ? 'Retirada no balcão'
                        : 'Consumo na mesa'}{' '}
                    · {order.paymentMethod}
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onRepeatOrder(order)}
                      className="min-h-[46px] rounded-2xl bg-surface text-foreground text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-surface-strong active:scale-95 transition-all"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Repetir</span>
                    </button>
                    <a
                      href={buildOrderWhatsApp(order)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[46px] rounded-2xl bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-primary-hover active:scale-95 transition-all"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )
        ) : (
          <div className="space-y-5">
            {/* Reservation Form */}
            <form
              onSubmit={handleSaveReservation}
              className="bg-card rounded-3xl p-5 card-shadow space-y-4"
            >
              <div>
                <h1 className="font-display text-2xl font-bold text-foreground">
                  Reservar mesa
                </h1>
                <p className="text-xs text-muted-foreground mt-1">
                  Garanta seu lugar perto do espaço kids para curtir em família.
                </p>
              </div>

              <div>
                <label
                  htmlFor="res-name"
                  className="block text-xs font-semibold text-foreground mb-1.5"
                >
                  Nome completo
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={resName}
                  onChange={(e) => setResName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full min-h-[48px] rounded-2xl bg-background border border-border px-4 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-xs font-semibold text-foreground mb-1.5"
                  >
                    Data
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={resDate}
                    onChange={(e) => setResDate(e.target.value)}
                    className="w-full min-h-[48px] rounded-2xl bg-background border border-border px-3 text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-time"
                    className="block text-xs font-semibold text-foreground mb-1.5"
                  >
                    Horário
                  </label>
                  <input
                    id="res-time"
                    type="time"
                    value={resTime}
                    onChange={(e) => setResTime(e.target.value)}
                    className="w-full min-h-[48px] rounded-2xl bg-background border border-border px-3 text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="res-guests"
                    className="block text-xs font-semibold text-foreground mb-1.5"
                  >
                    Adultos
                  </label>
                  <input
                    id="res-guests"
                    type="number"
                    min={1}
                    max={25}
                    value={resGuests}
                    onChange={(e) => setResGuests(Number(e.target.value) || 1)}
                    className="w-full min-h-[48px] rounded-2xl bg-background border border-border px-4 text-sm text-foreground tabular-nums focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-kids"
                    className="block text-xs font-semibold text-foreground mb-1.5"
                  >
                    Crianças
                  </label>
                  <input
                    id="res-kids"
                    type="number"
                    min={0}
                    max={20}
                    value={resKids}
                    onChange={(e) => setResKids(Number(e.target.value) || 0)}
                    className="w-full min-h-[48px] rounded-2xl bg-background border border-border px-4 text-sm text-foreground tabular-nums focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-notes"
                  className="block text-xs font-semibold text-foreground mb-1.5"
                >
                  Observação (opcional)
                </label>
                <input
                  id="res-notes"
                  type="text"
                  value={resNotes}
                  onChange={(e) => setResNotes(e.target.value)}
                  placeholder="Ex.: mesa próxima à brinquedoteca"
                  className="w-full min-h-[48px] rounded-2xl bg-background border border-border px-4 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[52px] rounded-2xl bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary-hover active:scale-[0.98] transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Reservar pelo WhatsApp</span>
              </button>
            </form>

            {/* Saved Reservations */}
            {reservations.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-display text-lg font-bold text-foreground px-1">
                  Suas reservas salvas
                </h2>
                {reservations.map((res) => (
                  <article
                    key={res.id}
                    className="bg-card rounded-3xl p-4 card-shadow flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-medium text-muted-foreground tabular-nums">
                        {res.date} às {res.time}
                      </p>
                      <h3 className="font-display text-lg font-bold text-foreground mt-0.5">
                        {res.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        {res.guests} adultos · {res.kidsCount}{' '}
                        {res.kidsCount === 1 ? 'criança' : 'crianças'}
                      </p>
                      {res.notes && (
                        <p className="text-xs text-foreground mt-1">{res.notes}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onRemoveReservation(res.id);
                        toast.success('Reserva removida.');
                      }}
                      aria-label={`Remover reserva de ${res.name}`}
                      className="w-10 h-10 rounded-xl bg-surface text-muted-foreground hover:text-primary flex items-center justify-center shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </motion.div>
  );
}
