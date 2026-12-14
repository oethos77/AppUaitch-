export const BRAND = {
  name: 'Uai Tchê Park',
  shortName: 'Uai Tchê',
  slogan: 'Forno a lenha, brasa gaúcha e diversão.',
  subtitle: 'Pizzaria, churrascaria e espaço kids em Montes Claros.',
  address: 'Av. Francisco Peres, 45, Guarujá, Montes Claros',
  phoneDisplay: '(38) 99999-0735',
  phoneDigits: '5538999990735',
  images: {
    heroOven: '/src/assets/images/hero_forno_pizza_1797265475799.jpg',
    margherita: '/src/assets/images/pizza_margherita_1797265475310.jpg',
    pepperoni: '/src/assets/images/pizza_pepperoni_1797265476034.jpg',
    quatroQueijos: '/src/assets/images/pizza_quatro_queijos_1797265475899.jpg',
    picanha: '/src/assets/images/churrasco_picanha_1797265476030.jpg',
    kidsArea: '/src/assets/images/area_kids_parque_1797265477384.jpg',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND.phoneDigits}?text=${encoded}`;
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
