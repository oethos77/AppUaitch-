import { motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { formatBRL } from '../data/brand';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import type { CartItem, MenuCategory, MenuItem } from '../types/app';
import { AppHeader } from './AppHeader';
import { MenuVisual } from './MenuVisual';

interface MenuScreenProps {
  selectedCategory: MenuCategory;
  onSelectCategory: (cat: MenuCategory) => void;
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onOpenCart: () => void;
  onBack: () => void;
}

export function MenuScreen({
  selectedCategory,
  onSelectCategory,
  cart,
  cartCount,
  cartTotal,
  onAddToCart,
  onUpdateQuantity,
  onOpenCart,
  onBack,
}: MenuScreenProps) {
  const filteredItems =
    selectedCategory === 'todos'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const getQuantity = (itemId: string) => {
    return cart.find((entry) => entry.item.id === itemId)?.quantity ?? 0;
  };

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item);
    toast.success(`${item.name} adicionado ao carrinho.`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-[100dvh] bg-background pb-36"
    >
      <AppHeader
        title="Cardápio"
        onBack={onBack}
        cartCount={cartCount}
        onOpenCart={onOpenCart}
      />

      {/* Category Filter Strip */}
      <div className="sticky top-14 z-20 bg-background/95 backdrop-blur-md border-b border-border py-3">
        <div
          className="flex gap-2 overflow-x-auto no-scrollbar px-4"
          role="tablist"
          aria-label="Categorias do cardápio"
        >
          {MENU_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category.id)}
                className={`min-h-[40px] px-4 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-all active:scale-95 ${
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-surface text-foreground hover:bg-surface-strong'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product List */}
      <main className="px-4 pt-5 space-y-4">
        <div className="px-1 flex items-baseline justify-between">
          <h1 className="font-display text-2xl font-bold text-foreground">
            {MENU_CATEGORIES.find((c) => c.id === selectedCategory)?.label ||
              'Cardápio'}
          </h1>
          <span className="text-xs text-muted-foreground tabular-nums">
            {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'itens'}
          </span>
        </div>

        <div className="space-y-4">
          {filteredItems.map((item) => {
            const qty = getQuantity(item.id);
            return (
              <article
                key={item.id}
                className="bg-card rounded-3xl overflow-hidden card-shadow flex flex-col"
              >
                <div className="flex gap-3.5 p-3.5">
                  <div className="w-[108px] h-[108px] rounded-2xl overflow-hidden shrink-0 bg-surface">
                    <MenuVisual item={item} />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col">
                    <p className="text-[11px] font-medium text-muted-foreground">
                      {item.meta}
                    </p>
                    <h3 className="font-display text-[19px] font-bold text-foreground leading-tight mt-0.5">
                      {item.name}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mt-1 line-clamp-2">
                      {item.description}
                    </p>
                    <p className="mt-auto pt-2 text-[17px] font-bold text-foreground tabular-nums">
                      {formatBRL(item.price)}
                    </p>
                  </div>
                </div>

                <div className="px-3.5 pb-3.5">
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className="w-full min-h-[48px] rounded-2xl bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary-hover active:scale-[0.98] transition-all"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Adicionar ao pedido</span>
                    </button>
                  ) : (
                    <div className="w-full min-h-[48px] rounded-2xl bg-surface px-2 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        aria-label={`Remover uma unidade de ${item.name}`}
                        className="w-11 h-11 rounded-xl bg-card text-foreground flex items-center justify-center card-shadow active:scale-95 transition-transform"
                      >
                        <Minus className="w-4 h-4" />
                      </button>

                      <span className="text-sm font-bold text-foreground tabular-nums">
                        {qty} {qty === 1 ? 'unidade' : 'unidades'}
                      </span>

                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        aria-label={`Adicionar mais uma unidade de ${item.name}`}
                        className="w-11 h-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center active:scale-95 transition-transform"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </main>

      {/* Floating Cart Bar above Bottom Tabs */}
      {cartCount > 0 && (
        <div className="fixed bottom-[72px] left-1/2 -translate-x-1/2 w-full max-w-[480px] px-4 z-30 pb-safe">
          <button
            type="button"
            onClick={onOpenCart}
            className="w-full min-h-[54px] rounded-2xl bg-[#0F172A] text-[#F8FAFC] px-4 flex items-center justify-between card-shadow-strong active:scale-[0.98] transition-transform"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
              <span className="text-sm font-bold">Ver carrinho</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tabular-nums">
                {formatBRL(cartTotal)}
              </span>
              <ShoppingBag className="w-4 h-4" />
            </div>
          </button>
        </div>
      )}
    </motion.div>
  );
}
