export enum Category {
  BURGERS = 'Hamburguesas',
  PIZZAS = 'Pizzas',
  ARMA_TU_PIZZA = 'Arma tu Pizza',
  AL_PLATO = 'Al Plato',
  SANDWICHES = 'Sandwiches',
  PICADAS = 'Picadas',
  PROMOS = 'Promos',
  CAJITA_FELIZ = 'Cajita Feliz'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  isSpicy?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}