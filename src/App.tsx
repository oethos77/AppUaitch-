import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import { BottomTabs } from './components/BottomTabs';
import { CartSheet } from './components/CartSheet';
import { HomeScreen } from './components/HomeScreen';
import { LoginScreen } from './components/LoginScreen';
import { MenuScreen } from './components/MenuScreen';
import { OrdersScreen } from './components/OrdersScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { useAppStore } from './hooks/useAppStore';
import type { MenuCategory, OrderRecord, TabKey } from './types/app';

export default function App() {
  const {
    user,
    setUser,
    logout,
    cart,
    cartCount,
    cartTotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    orders,
    saveOrder,
    reservations,
    addReservation,
    removeReservation,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<TabKey>('inicio');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('todos');
  const [ordersSection, setOrdersSection] = useState<'pedidos' | 'reservas'>('pedidos');
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Subtle offline awareness for PWA
  useEffect(() => {
    const onOffline = () => {
      toast.warning('Você está offline. Seus dados salvos continuam disponíveis.');
    };
    const onOnline = () => {
      toast.success('Conexão restabelecida.');
    };
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, []);

  const handleGoToMenu = (category: MenuCategory = 'todos') => {
    setSelectedCategory(category);
    setActiveTab('cardapio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToReserve = () => {
    setOrdersSection('reservas');
    setActiveTab('pedidos');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: TabKey) => {
    if (tab === 'pedidos') {
      setOrdersSection('pedidos');
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinalizeOrder = (order: OrderRecord) => {
    saveOrder(order);
    clearCart();
    setOrdersSection('pedidos');
    setActiveTab('pedidos');
  };

  const handleRepeatOrder = (order: OrderRecord) => {
    order.items.forEach(({ item, quantity }) => {
      for (let i = 0; i < quantity; i += 1) {
        addToCart(item);
      }
    });
    toast.success('Itens adicionados novamente ao carrinho.');
    setIsCartOpen(true);
  };

  const handleLogout = () => {
    logout();
    setActiveTab('inicio');
    toast.success('Você saiu da conta.');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] w-full flex justify-center bg-[#0B111B]">
        {/* Mobile App Shell (max 480px centered on desktop) */}
        <div className="relative w-full max-w-[480px] min-h-[100dvh] bg-background overflow-x-clip sm:shadow-[0_0_80px_rgba(0,0,0,0.65)] sm:border-x sm:border-white/10">
          <Toaster
            position="top-center"
            richColors
            toastOptions={{
              style: {
                fontFamily: 'Raleway, system-ui, sans-serif',
                borderRadius: '16px',
              },
            }}
          />

          <AnimatePresence mode="wait">
            {!user ? (
              <LoginScreen
                key="login"
                onAuthenticate={(profile) => {
                  setUser(profile);
                  setActiveTab('inicio');
                }}
              />
            ) : (
              <div key={`tab-shell-${activeTab}`}>
                {activeTab === 'inicio' && (
                  <HomeScreen
                    userName={user.name}
                    cartCount={cartCount}
                    onOpenCart={() => setIsCartOpen(true)}
                    onGoToMenu={handleGoToMenu}
                    onGoToReserve={handleGoToReserve}
                  />
                )}

                {activeTab === 'cardapio' && (
                  <MenuScreen
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                    cart={cart}
                    cartCount={cartCount}
                    cartTotal={cartTotal}
                    onAddToCart={addToCart}
                    onUpdateQuantity={updateQuantity}
                    onOpenCart={() => setIsCartOpen(true)}
                    onBack={() => setActiveTab('inicio')}
                  />
                )}

                {activeTab === 'pedidos' && (
                  <OrdersScreen
                    initialSection={ordersSection}
                    userName={user.name}
                    orders={orders}
                    reservations={reservations}
                    onAddReservation={addReservation}
                    onRemoveReservation={removeReservation}
                    onRepeatOrder={handleRepeatOrder}
                    onBack={() => setActiveTab('inicio')}
                    onGoToMenu={() => handleGoToMenu('todos')}
                  />
                )}

                {activeTab === 'perfil' && (
                  <ProfileScreen
                    user={user}
                    ordersCount={orders.length}
                    reservationsCount={reservations.length}
                    onLogout={handleLogout}
                    onBack={() => setActiveTab('inicio')}
                  />
                )}
              </div>
            )}
          </AnimatePresence>

          {/* Fixed Bottom Tabs (only when logged in / guest active) */}
          {user && (
            <BottomTabs
              activeTab={activeTab}
              onSelectTab={handleSelectTab}
              cartCount={cartCount}
              ordersCount={orders.length}
            />
          )}

          {/* Persistent Cart Checkout Sheet */}
          <CartSheet
            isOpen={isCartOpen}
            cart={cart}
            total={cartTotal}
            defaultName={user?.name || ''}
            onClose={() => setIsCartOpen(false)}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeFromCart}
            onFinalize={handleFinalizeOrder}
          />
        </div>
      </div>
    </MotionConfig>
  );
}
