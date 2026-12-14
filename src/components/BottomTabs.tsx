import { ClipboardList, Home, User, UtensilsCrossed } from 'lucide-react';
import type { TabKey } from '../types/app';

interface BottomTabsProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  cartCount: number;
  ordersCount: number;
}

const TABS: { key: TabKey; label: string; icon: typeof Home }[] = [
  { key: 'inicio', label: 'Início', icon: Home },
  { key: 'cardapio', label: 'Cardápio', icon: UtensilsCrossed },
  { key: 'pedidos', label: 'Pedidos', icon: ClipboardList },
  { key: 'perfil', label: 'Perfil', icon: User },
];

export function BottomTabs({
  activeTab,
  onSelectTab,
  cartCount,
  ordersCount,
}: BottomTabsProps) {
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40 bg-card/95 backdrop-blur-md border-t border-border pb-safe"
    >
      <div className="grid grid-cols-4 h-16 px-1">
        {TABS.map(({ key, label, icon: Icon }) => {
          const isActive = activeTab === key;
          const badge =
            key === 'cardapio'
              ? cartCount
              : key === 'pedidos'
                ? ordersCount
                : 0;

          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectTab(key)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] rounded-2xl transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-primary ${
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="relative flex items-center justify-center">
                <Icon
                  className="w-[22px] h-[22px]"
                  strokeWidth={isActive ? 2.4 : 1.85}
                />
                {badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {badge}
                  </span>
                )}
              </span>
              <span
                className={`text-[11px] leading-none whitespace-nowrap ${
                  isActive ? 'font-bold' : 'font-medium'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
