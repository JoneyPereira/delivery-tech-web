export interface Restaurant {
  id: string;
  name: string;
  category: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  distance: number;
  image: string;
  tags: string[];
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export interface Address {
  id: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  label: string;
}

export interface PaymentMethod {
  id: string;
  type: 'credit' | 'debit' | 'pix';
  cardNumber?: string;
  cardName?: string;
  expiryDate?: string;
  label: string;
}

export const mockRestaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Pizzaria Bella Napoli',
    category: 'Italiana',
    rating: 4.8,
    deliveryTime: '30-40 min',
    deliveryFee: 5.90,
    distance: 2.5,
    image: 'https://images.unsplash.com/photo-1651981075280-9a9e01acbff0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnQlMjBmb29kfGVufDF8fHx8MTc3ODkzOTc3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Pizza', 'Italiana', 'Massa'],
  },
  {
    id: '2',
    name: 'Burger House',
    category: 'Hambúrguer',
    rating: 4.6,
    deliveryTime: '25-35 min',
    deliveryFee: 4.50,
    distance: 1.8,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBmYXN0JTIwZm9vZHxlbnwxfHx8fDE3Nzg3NTEyNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Hambúrguer', 'Fast Food', 'Americano'],
  },
  {
    id: '3',
    name: 'Sushi Zen',
    category: 'Japonesa',
    rating: 4.9,
    deliveryTime: '40-50 min',
    deliveryFee: 8.90,
    distance: 4.2,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMGphcGFuZXNlJTIwZm9vZHxlbnwxfHx8fDE3Nzg4Mzg5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Sushi', 'Japonesa', 'Peixe'],
  },
  {
    id: '4',
    name: 'Pasta & Vino',
    category: 'Italiana',
    rating: 4.7,
    deliveryTime: '35-45 min',
    deliveryFee: 6.90,
    distance: 3.1,
    image: 'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGl0YWxpYW4lMjBmb29kfGVufDF8fHx8MTc3ODg5MDY2Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Massa', 'Italiana', 'Vinho'],
  },
  {
    id: '5',
    name: 'Açaí da Praia',
    category: 'Saudável',
    rating: 4.5,
    deliveryTime: '20-30 min',
    deliveryFee: 3.90,
    distance: 1.2,
    image: 'https://images.unsplash.com/photo-1654923064926-be7e64267a31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2FpJTIwYm93bCUyMGhlYWx0aHl8ZW58MXx8fHwxNzc4OTM5Nzc0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Açaí', 'Saudável', 'Natural'],
  },
];

export const mockMenuItems: Record<string, MenuItem[]> = {
  '1': [
    {
      id: '1-1',
      restaurantId: '1',
      name: 'Pizza Margherita',
      description: 'Molho de tomate, mussarela, manjericão fresco',
      price: 45.90,
      category: 'Pizzas Tradicionais',
      image: 'https://images.unsplash.com/photo-1651981075280-9a9e01acbff0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnQlMjBmb29kfGVufDF8fHx8MTc3ODkzOTc3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: '1-2',
      restaurantId: '1',
      name: 'Pizza Calabresa',
      description: 'Molho de tomate, mussarela, calabresa, cebola',
      price: 49.90,
      category: 'Pizzas Tradicionais',
      image: 'https://images.unsplash.com/photo-1651981075280-9a9e01acbff0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnQlMjBmb29kfGVufDF8fHx8MTc3ODkzOTc3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: '1-3',
      restaurantId: '1',
      name: 'Pizza Quatro Queijos',
      description: 'Mussarela, provolone, gorgonzola, parmesão',
      price: 52.90,
      category: 'Pizzas Especiais',
      image: 'https://images.unsplash.com/photo-1651981075280-9a9e01acbff0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnQlMjBmb29kfGVufDF8fHx8MTc3ODkzOTc3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: '1-4',
      restaurantId: '1',
      name: 'Refrigerante Lata',
      description: 'Coca-Cola, Guaraná ou Sprite',
      price: 5.90,
      category: 'Bebidas',
      image: 'https://images.unsplash.com/photo-1651981075280-9a9e01acbff0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnQlMjBmb29kfGVufDF8fHx8MTc3ODkzOTc3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ],
  '2': [
    {
      id: '2-1',
      restaurantId: '2',
      name: 'Classic Burger',
      description: 'Hambúrguer 180g, queijo, alface, tomate, cebola',
      price: 32.90,
      category: 'Hambúrgueres',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBmYXN0JTIwZm9vZHxlbnwxfHx8fDE3Nzg3NTEyNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: '2-2',
      restaurantId: '2',
      name: 'Bacon Burger',
      description: 'Hambúrguer 180g, bacon crocante, queijo cheddar',
      price: 38.90,
      category: 'Hambúrgueres',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBmYXN0JTIwZm9vZHxlbnwxfHx8fDE3Nzg3NTEyNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: '2-3',
      restaurantId: '2',
      name: 'Batata Frita Grande',
      description: 'Porção de batatas fritas crocantes',
      price: 15.90,
      category: 'Acompanhamentos',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBmYXN0JTIwZm9vZHxlbnwxfHx8fDE3Nzg3NTEyNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ],
  '3': [
    {
      id: '3-1',
      restaurantId: '3',
      name: 'Combo Sushi 20 peças',
      description: 'Mix variado de sushis e sashimis',
      price: 68.90,
      category: 'Combos',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMGphcGFuZXNlJTIwZm9vZHxlbnwxfHx8fDE3Nzg4Mzg5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: '3-2',
      restaurantId: '3',
      name: 'Hot Roll Salmão',
      description: '8 unidades empanadas com salmão e cream cheese',
      price: 42.90,
      category: 'Hot Rolls',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMGphcGFuZXNlJTIwZm9vZHxlbnwxfHx8fDE3Nzg4Mzg5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ],
};

export const mockAddresses: Address[] = [
  {
    id: 'addr1',
    street: 'Rua das Flores',
    number: '123',
    complement: 'Apto 45',
    neighborhood: 'Jardim Botânico',
    city: 'Rio de Janeiro',
    state: 'RJ',
    zipCode: '22461-000',
    label: 'Casa',
  },
  {
    id: 'addr2',
    street: 'Av. Paulista',
    number: '1000',
    neighborhood: 'Bela Vista',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '01310-100',
    label: 'Trabalho',
  },
];

export const mockPaymentMethods: PaymentMethod[] = [
  {
    id: 'card1',
    type: 'credit',
    cardNumber: '**** **** **** 1234',
    cardName: 'MARIA SILVA',
    expiryDate: '12/27',
    label: 'Cartão de Crédito',
  },
  {
    id: 'pix1',
    type: 'pix',
    label: 'Pix',
  },
];

export const validCoupons = [
  { code: 'PRIMEIRACOMPRA', discount: 15, type: 'percentage' as const },
  { code: 'FRETE10', discount: 10, type: 'fixed' as const },
  { code: 'DESCONTO20', discount: 20, type: 'percentage' as const },
];
