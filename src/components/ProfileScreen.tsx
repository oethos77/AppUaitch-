import { motion } from 'framer-motion';
import { LogOut, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import type { UserProfile } from '../types/app';
import { AppHeader } from './AppHeader';
import { PWAInstallButton } from './PWAInstallButton';

interface ProfileScreenProps {
  user: UserProfile;
  ordersCount: number;
  reservationsCount: number;
  onLogout: () => void;
  onBack: () => void;
}

export function ProfileScreen({
  user,
  ordersCount,
  reservationsCount,
  onLogout,
  onBack,
}: ProfileScreenProps) {
  const initial = (user.name || 'V').charAt(0).toUpperCase();
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de falar com a equipe do Uai Tchê Park.'
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-[100dvh] bg-background pb-28"
    >
      <AppHeader title="Perfil" onBack={onBack} />

      <main className="px-4 pt-5 space-y-5">
        {/* User Summary */}
        <section className="bg-card rounded-3xl p-5 card-shadow flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary text-primary-foreground font-display text-2xl font-extrabold flex items-center justify-center shrink-0">
            {initial}
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl font-bold text-foreground truncate">
              {user.name}
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              {user.isGuest
                ? 'Acesso como visitante'
                : user.phone || 'Cliente cadastrado'}
            </p>
            <p className="text-xs text-foreground mt-2 tabular-nums">
              {ordersCount} {ordersCount === 1 ? 'pedido' : 'pedidos'} ·{' '}
              {reservationsCount}{' '}
              {reservationsCount === 1 ? 'reserva' : 'reservas'}
            </p>
          </div>
        </section>

        {/* PWA Install */}
        <PWAInstallButton />

        {/* Store Details */}
        <section className="bg-card rounded-3xl p-5 card-shadow space-y-4">
          <h2 className="font-display text-xl font-bold text-foreground">
            {BRAND.name}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {BRAND.slogan} {BRAND.subtitle}
          </p>

          <div className="space-y-3 pt-1">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">Endereço</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {BRAND.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">WhatsApp</p>
                <p className="text-xs text-muted-foreground mt-0.5 tabular-nums">
                  {BRAND.phoneDisplay}
                </p>
              </div>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[50px] rounded-2xl bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary-hover active:scale-[0.98] transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Entrar em contato</span>
          </a>
        </section>

        {/* Logout */}
        <button
          type="button"
          onClick={onLogout}
          className="w-full min-h-[50px] rounded-2xl bg-surface text-foreground text-sm font-semibold flex items-center justify-center gap-2 hover:bg-surface-strong active:scale-[0.98] transition-all"
        >
          <LogOut className="w-4 h-4 text-primary" />
          <span>{user.isGuest ? 'Voltar para o login' : 'Sair da conta'}</span>
        </button>
      </main>
    </motion.div>
  );
}
