export type TabKey = 'inicio' | 'cardapio' | 'pedidos' | 'perfil';

export type MenuCategory = 'todos' | 'pizzas' | 'churrasco' | 'kids' | 'bebidas';

export type VisualVariant = 'calabresa' | 'espeto' | 'costela' | 'suco' | 'refri';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<MenuCategory, 'todos'>;
  meta: string;
  image?: string;
  imageAlt?: string;
  visualVariant?: VisualVariant;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export type FulfillmentType = 'mesa' | 'retirada' | 'entrega';

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: CartItem[];
  total: number;
  fulfillment: FulfillmentType;
  customerName: string;
  address?: string;
  notes?: string;
  paymentMethod: string;
  status: 'enviado';
}

export interface ReservationRecord {
  id: string;
  createdAt: string;
  name: string;
  date: string;
  time: string;
  guests: number;
  kidsCount: number;
  notes?: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  isGuest: boolean;
}
