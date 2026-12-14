import { ChevronLeft, ShoppingBag } from 'lucide-react';

interface AppHeaderProps {
  title: string;
  onBack?: () => void;
  showBack?: boolean;
  cartCount?: number;
  onOpenCart?: () => void;
  rightSlot?: React.ReactNode;
}

export function AppHeader({
  title,
  onBack,
  showBack = true,
  cartCount = 0,
  onOpenCart,
  rightSlot,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 h-14 shrink-0 bg-background/95 backdrop-blur-md border-b border-border px-3 flex items-center justify-between gap-2 pt-safe">
      <div className="w-11 flex items-center justify-start shrink-0">
        {showBack && onBack ? (
          <button
            type="button"
            onClick={onBack}
            aria-label="Voltar"
            className="w-11 h-11 rounded-full flex items-center justify-center text-foreground hover:bg-surface active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-primary"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={2} />
          </button>
        ) : null}
      </div>

      <h2 className="font-display text-[19px] font-bold tracking-tight text-foreground truncate text-center flex-1">
        {title}
      </h2>

      <div className="min-w-[44px] flex items-center justify-end shrink-0">
        {rightSlot ? (
          rightSlot
        ) : onOpenCart ? (
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrinho com ${cartCount} itens`}
            className="relative w-11 h-11 rounded-full flex items-center justify-center text-foreground hover:bg-surface active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-primary"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={2} />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        ) : null}
      </div>
    </header>
  );
}
