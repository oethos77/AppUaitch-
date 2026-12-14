import { motion } from 'framer-motion';
import { ArrowRight, MapPin, MessageCircle, Phone, ShoppingBag } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { GALLERY_PHOTOS } from '../data/menu';
import type { MenuCategory } from '../types/app';
import { PWAInstallButton } from './PWAInstallButton';

interface HomeScreenProps {
  userName: string;
  cartCount: number;
  onOpenCart: () => void;
  onGoToMenu: (category: MenuCategory) => void;
  onGoToReserve: () => void;
}

export function HomeScreen({
  userName,
  cartCount,
  onOpenCart,
  onGoToMenu,
  onGoToReserve,
}: HomeScreenProps) {
  const firstName = userName.split(' ')[0];
  const contactUrl = buildWhatsAppUrl(
    'Olá! Gostaria de mais informações sobre o Uai Tchê Park.'
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="pb-28 bg-background min-h-[100dvh]"
    >
      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-30 h-14 bg-background/95 backdrop-blur-md border-b border-border px-4 flex items-center justify-between pt-safe">
        <span className="font-display text-xl font-extrabold text-foreground tracking-tight whitespace-nowrap">
          {BRAND.name}
        </span>

        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Abrir carrinho com ${cartCount} itens`}
          className="relative w-11 h-11 rounded-full flex items-center justify-center text-foreground hover:bg-surface active:scale-95 transition-transform"
        >
          <ShoppingBag className="w-5 h-5" strokeWidth={2} />
          {cartCount > 0 && (
            <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      <main className="px-4 pt-5 space-y-8">
        {/* Hero Card */}
        <section className="space-y-4">
          <div className="px-1">
            <p className="text-xs font-medium text-muted-foreground">
              Olá, {firstName} · Guarujá, Montes Claros
            </p>
            <h1 className="font-display text-[32px] leading-[1.08] font-extrabold text-foreground mt-1 tracking-tight">
              Forno a lenha, brasa e diversão.
            </h1>
          </div>

          <div className="relative h-[250px] w-full rounded-[28px] overflow-hidden card-shadow-strong bg-[#0F172A]">
            <img
              src={BRAND.images.heroOven}
              alt="Pizza artesanal saindo do forno a lenha do Uai Tchê Park"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
              <p className="text-sm font-medium text-[#F8FAFC] max-w-[190px] leading-snug">
                Pizzas artesanais e cortes na brasa para reunir a família.
              </p>
              <button
                type="button"
                onClick={() => onGoToMenu('pizzas')}
                className="shrink-0 min-h-[48px] px-5 rounded-2xl bg-primary text-primary-foreground text-sm font-bold flex items-center gap-1.5 hover:bg-primary-hover active:scale-95 transition-all"
              >
                <span>Cardápio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Varying Rhythm Pillars: Pizzaria, Churrascaria, Parque Infantil */}
        <section className="space-y-5" aria-label="Nossas experiências">
          <h2 className="font-display text-2xl font-bold text-foreground px-1">
            Três experiências em um lugar
          </h2>

          {/* Pillar 1: Image Left / Text Right */}
          <button
            type="button"
            onClick={() => onGoToMenu('pizzas')}
            className="w-full text-left bg-card rounded-3xl p-3 flex items-center gap-4 card-shadow hover:bg-surface/40 active:scale-[0.99] transition-all"
          >
            <div className="w-[116px] h-[116px] shrink-0 rounded-2xl overflow-hidden bg-surface">
              <img
                src={BRAND.images.margherita}
                alt="Pizza Margherita artesanal"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0 pr-1">
              <p className="text-xs font-medium text-muted-foreground">Pizzaria</p>
              <h3 className="font-display text-xl font-bold text-foreground mt-0.5">
                Forno a lenha
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mt-1 line-clamp-2">
                Massa aberta na hora, borda dourada e ingredientes frescos.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-primary mt-2.5">
                Ver pizzas
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>

          {/* Pillar 2: Text Left / Image Right (reversed rhythm) */}
          <button
            type="button"
            onClick={() => onGoToMenu('churrasco')}
            className="w-full text-left bg-card rounded-3xl p-3 flex items-center gap-4 card-shadow hover:bg-surface/40 active:scale-[0.99] transition-all"
          >
            <div className="flex-1 min-w-0 pl-2">
              <p className="text-xs font-medium text-muted-foreground">Churrascaria</p>
              <h3 className="font-display text-xl font-bold text-foreground mt-0.5">
                Cortes na brasa
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mt-1 line-clamp-2">
                Picanha, costela e tábuas preparadas no carvão para dividir.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-primary mt-2.5">
                Ver churrasco
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="w-[116px] h-[116px] shrink-0 rounded-2xl overflow-hidden bg-surface">
              <img
                src={BRAND.images.picanha}
                alt="Picanha fatiada na brasa"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </button>

          {/* Pillar 3: Full-width Editorial Card — Parque Infantil */}
          <div className="bg-card rounded-3xl overflow-hidden card-shadow">
            <div className="relative h-[196px] w-full bg-surface">
              <img
                src={BRAND.images.kidsArea}
                alt="Área kids segura com piscina de bolinhas e escorregador de madeira"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-muted-foreground">
                Parque infantil · Espaço kids
              </p>
              <h3 className="font-display text-2xl font-bold text-foreground mt-1">
                Diversão para as crianças
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                Enquanto os adultos aproveitam a mesa, os pequenos brincam com
                tranquilidade na piscina de bolinhas, escorregador e piso acolchoado.
              </p>
              <div className="grid grid-cols-2 gap-3 mt-5">
                <button
                  type="button"
                  onClick={() => onGoToMenu('kids')}
                  className="min-h-[48px] px-4 rounded-2xl bg-surface text-foreground text-sm font-bold hover:bg-surface-strong active:scale-95 transition-all"
                >
                  Acesso kids
                </button>
                <button
                  type="button"
                  onClick={onGoToReserve}
                  className="min-h-[48px] px-4 rounded-2xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary-hover active:scale-95 transition-all"
                >
                  Reservar mesa
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Horizontal Photo Gallery */}
        <section className="space-y-3" aria-label="Galeria da casa">
          <div className="flex items-baseline justify-between px-1">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Por dentro da casa
            </h2>
            <span className="text-xs text-muted-foreground">Deslize</span>
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 snap-x snap-mandatory">
            {GALLERY_PHOTOS.map((photo) => (
              <figure
                key={photo.id}
                className="w-[216px] shrink-0 snap-start rounded-3xl overflow-hidden bg-card card-shadow"
              >
                <div className="h-[148px] w-full bg-surface">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-3.5">
                  <p className="text-sm font-bold text-foreground leading-tight">
                    {photo.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Location & Contact */}
        <section className="bg-card rounded-3xl p-5 card-shadow space-y-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              Localização e contato
            </p>
            <h2 className="font-display text-2xl font-bold text-foreground mt-1">
              Venha nos visitar
            </h2>
          </div>

          <div className="space-y-3 text-sm text-foreground">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold">Endereço</p>
                <p className="text-muted-foreground text-xs leading-relaxed mt-0.5">
                  {BRAND.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold">Telefone e WhatsApp</p>
                <p className="text-muted-foreground text-xs mt-0.5 tabular-nums">
                  {BRAND.phoneDisplay}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-1 space-y-2.5">
            <a
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[50px] rounded-2xl bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary-hover active:scale-[0.98] transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Entrar em contato</span>
            </a>

            <PWAInstallButton />
          </div>
        </section>
      </main>
    </motion.div>
  );
}
