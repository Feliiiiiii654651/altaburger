import { Category, MenuItem } from './types';

export const WHATSAPP_NUMBER = "5493834217758";
export const LOCATION_MAP_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.0168878894544!2d-58.38157048477038!3d-34.60373888045939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4aa9f0a6da5edb%3A0x11bead4e234e558b!2sObelisco!5e0!3m2!1ses-419!2sar!4v1695689123456!5m2!1ses-419!2sar";
export const PAYMENT_METHODS = [
  "Efectivo",
  "Mercado Pago",
  "Transferencia Bancaria",
  "Débito / Crédito"
];

export const MENU_ITEMS: MenuItem[] = [
  // HAMBURGUESAS (11 productos) - Aumento de $1000
  {
    id: 'b1',
    name: 'Burguer de la Casa',
    description: 'Medallón doble, doble queso, guacamole, huevo frito, papas pay',
    price: 9000,
    category: Category.BURGERS,
    image: 'https://www.recetasnestle.com.ec/sites/default/files/srh_recipes/13d252b964447e64a64e17a6f33c069a.jpg',
    isSpicy: true
  },
  {
    id: 'b2',
    name: 'Burguer Especial',
    description: 'Medallón, jamón, queso, huevo, lechuga, tomate, papas',
    price: 7000,
    category: Category.BURGERS,
    image: 'https://www.boxonline.com.ar/multimedia/imagenes/fotos/2023-12-26//265-box-2023-05-09-17-06-hamcom.jpg',
    isSpicy: true
  },
  {
    id: 'b3',
    name: 'Burguer Cheddar',
    description: 'Medallón, lechuga, tomate, cheddar, cebolla caramelizada, panceta, papas',
    price: 8000,
    category: Category.BURGERS,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsBXLzDDKKXKyBRmGZeEzBKmghGFRwyCvVAw&s',
    isSpicy: true
  },
  {
    id: 'b4',
    name: 'Burguer Doble',
    description: 'Medallón, jamón, queso, huevo, lechuga, tomate, papas',
    price: 9000,
    category: Category.BURGERS,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6vOPwURyvLTSF5xDW1JBfKKO0au8nx0Ibrw&s',
    isSpicy: true
  },
  {
    id: 'b5',
    name: 'Paty Especial',
    description: 'Medallón, jamón, queso, huevo, lechuga, tomate, papas',
    price: 8000,
    category: Category.BURGERS,
    image: 'https://viejodave.com.ar/wp-content/uploads/2024/02/hamburguesa-jamon-queso-lechuga-tomate-y-huevo-carne-01.jpg',
    isSpicy: true
  },
  {
    id: 'b6',
    name: 'Paty Cheddar',
    description: 'Medallón, lechuga, tomate, cheddar, cebolla caramelizada, panceta, papas',
    price: 9500,
    category: Category.BURGERS,
    image: 'https://www.circuitogastronomico.com/wp-content/uploads/2024/09/burger-inc.png',
    isSpicy: true
  },
  {
    id: 'b7',
    name: 'Paty Doble',
    description: 'Medallón, jamón, queso, huevo, lechuga, tomate, papas',
    price: 10500,
    category: Category.BURGERS,
    image: 'https://betos.com.ar/wp-content/uploads/2019/12/hambur-doble.png',
    isSpicy: true
  },
  {
    id: 'b8',
    name: 'Zapping Especial',
    description: 'Carne, jamón, queso, huevo, lechuga, tomate, papas',
    price: 10000,
    category: Category.BURGERS,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE55PDsoRMgaf108NOzYNz-HIRj9QbL30ocQ&s',
    isSpicy: true
  },
  {
    id: 'b9',
    name: 'Zapping Cheddar',
    description: 'Carne, lechuga, tomate, cheddar, cebolla caramelizada, panceta, papas',
    price: 11500,
    category: Category.BURGERS,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2umc39Y_Y9KMB7aVdypRbKGN3ZTB85iEXVQ&s',
    isSpicy: true
  },
  {
    id: 'b10',
    name: 'Zapping Doble',
    description: 'Carne, jamón, queso, huevo, lechuga, tomate, papas',
    price: 14000,
    category: Category.BURGERS,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsSJnS_Jkjw9oSh6CXeiZdgDYKQEMjoCOmGA&s',
    isSpicy: true
  },

  // PIZZAS (19 productos) - Aumento de $1000
  {
    id: 'p1',
    name: 'Muzza',
    description: 'Salsa, muzzarella, aceitunas',
    price: 9000,
    category: Category.PIZZAS,
    image: 'https://saborargento.com.ar/wp-content/uploads/2023/09/Receta-de-Pizza-Muzzarella.jpg',
    isSpicy: true
  },
  {
    id: 'p2',
    name: 'Especial',
    description: 'Salsa, muzzarella, jamón, huevo, morrón, aceitunas',
    price: 10000,
    category: Category.PIZZAS,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1yTTpURkRAmTlrcnzHwb-XNLNU_gkGp3sQg&s',
    isSpicy: true
  },
  {
    id: 'p3',
    name: 'Napolitana',
    description: 'Salsa, muzzarella, tomate, aceitunas',
    price: 9500,
    category: Category.PIZZAS,
    image: 'https://media.elgourmet.com/article/8metlvp345_portada-pizza.jpg',
    isSpicy: true
  },
  {
    id: 'p4',
    name: 'Calabresa',
    description: 'Salsa, muzzarella, calabresa, aceitunas',
    price: 10500,
    category: Category.PIZZAS,
    image: 'https://cdn.pedix.app/bzQ1KmPlactsBj0He8ZD/products/1606237798752.png?size=800x800',
    isSpicy: true
  },
  {
    id: 'p5',
    name: 'Choclo',
    description: 'Salsa, muzzarella, choclo, aceitunas',
    price: 9500,
    category: Category.PIZZAS,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdamqBk5sfN-1fOTVIwsn4f0m_IpyBnUSrqg&s',
    isSpicy: true
  },
  {
    id: 'p6',
    name: 'Rúcula',
    description: 'Salsa, muzzarella, jamón crudo, cherry, aceitunas',
    price: 11500,
    category: Category.PIZZAS,
    image: 'https://cdn0.recetasgratis.net/es/posts/5/6/1/pizza_con_rucula_y_tomates_cherry_65165_orig.jpg',
    isSpicy: true
  },
  {
    id: 'p7',
    name: 'Cuatro Queso',
    description: 'Salsa, muzzarella, roquefort, tibo, cheddar, aceitunas',
    price: 11500,
    category: Category.PIZZAS,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsHTIJaNtBKXGnhPOivWSbzWks1ZyzmlkJLw&s',
    isSpicy: true
  },
  {
    id: 'p8',
    name: 'Roquefort',
    description: 'Salsa, muzzarella, queso azul, aceitunas',
    price: 11500,
    category: Category.PIZZAS,
    image: 'https://img-global.cpcdn.com/recipes/d53d5968c0b16951/400x400cq80/photo.jpg',
    isSpicy: true
  },
  {
    id: 'p9',
    name: 'Anchoa',
    description: 'Salsa, muzzarella, anchoa, huevo, morrón, aceitunas',
    price: 14000,
    category: Category.PIZZAS,
    image: 'https://img-global.cpcdn.com/recipes/recipes_16196_v1393347001_receta_foto_00016196/1200x630cq80/photo.jpg',
    isSpicy: true
  },
  {
    id: 'p10',
    name: 'Atún',
    description: 'Salsa, muzzarella, atún, huevo, aceitunas',
    price: 14000,
    category: Category.PIZZAS,
    image: 'https://alamar.co/wp-content/uploads/2020/04/pizza_de_at__n_con_aceitunas_negras_y_champi__ones-366x366.jpg',
    isSpicy: true
  },
  {
    id: 'p11',
    name: 'Palmitos',
    description: 'Salsa, muzzarella, jamón, palmitos, salsa golf, morrón, aceitunas',
    price: 14000,
    category: Category.PIZZAS,
    image: 'https://danionline.es/img/cms/blog/PIZZA_PALMITOS.webp',
    isSpicy: true
  },
  {
    id: 'p12',
    name: 'Champiñon',
    description: 'Salsa, muzzarella, champiñon, aceitunas',
    price: 13500,
    category: Category.PIZZAS,
    image: 'https://i.ytimg.com/vi/oAsLN8eTDJc/maxresdefault.jpg',
    isSpicy: true
  },
  {
    id: 'p13',
    name: 'Caprese',
    description: 'Salsa, muzzarella, cherry, albahaca, aceitunas',
    price: 12000,
    category: Category.PIZZAS,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSBwmQcexIAQ8fRKMJClwos38TJtQdY3O3ig&s',
    isSpicy: true
  },
  {
    id: 'p14',
    name: 'Primavera',
    description: 'Salsa, muzzarella, cherry, cebolla de verdeo, aceitunas',
    price: 14000,
    category: Category.PIZZAS,
    image: 'https://imagenes.montevideo.com.uy/imgnoticias/201409/W880_H495/466758.JPG',
    isSpicy: true
  },
  {
    id: 'p15',
    name: 'Mexicana',
    description: 'Salsa, muzzarella, bife de lomo, morrón, cebolla, ají, aceitunas',
    price: 14000,
    category: Category.PIZZAS,
    image: 'https://lapizzeriapuntadeleste.com/wp-content/uploads/2024/07/pizza-mexicana-.png',
    isSpicy: true
  },
  {
    id: 'p16',
    name: 'Argentina',
    description: 'Salsa, muzzarella, papa frita, huevo frito, morrón, aceitunas',
    price: 14000,
    category: Category.PIZZAS,
    image: 'https://i.pinimg.com/736x/60/77/88/607788a902fdbd0da985a919f5745a6f.jpg',
    isSpicy: true
  },
  {
    id: 'p17',
    name: 'Fugaza',
    description: 'Muzzarella, cebolla morada, cebolla blanca, cebolla de verdeo, aceitunas',
    price: 10000,
    category: Category.PIZZAS,
    image: 'https://cdn0.recetasgratis.net/es/posts/8/0/2/pizza_fugazzeta_7208_paso_6_600.jpg',
    isSpicy: true
  },
  {
    id: 'p18',
    name: 'Fugaceta',
    description: 'Muzzarella, cebolla, aceitunas',
    price: 10000,
    category: Category.PIZZAS,
    image: 'https://img-global.cpcdn.com/recipes/973aa4b925d605e7/240x320cq80/photo.jpg',
    isSpicy: true
  },
  {
    id: 'p19',
    name: 'Ananá',
    description: 'Salsa, muzzarella, jamón, ananá, aceitunas',
    price: 14000,
    category: Category.PIZZAS,
    image: 'https://losmaestros.com.ar/wp-content/uploads/2023/12/anana.jpg',
    isSpicy: true
  },

  // AL PLATO (2 productos) - Aumento de $1000
  {
    id: 'ap1',
    name: 'Mila Napolitana',
    description: 'Milanesa, salsa, queso, jamón, papas',
    price: 10000,
    category: Category.AL_PLATO,
    image: 'https://cuk-it.com/wp-content/uploads/2022/09/milanesa-napo-stories-5.webp',
    isSpicy: true
  },
  {
    id: 'ap2',
    name: 'Mila a Caballo',
    description: 'Milanesa, huevo frito, papas',
    price: 10000,
    category: Category.AL_PLATO,
    image: 'https://locosxlaparrilla.com/wp-content/uploads/2015/02/Receta-Recetas-locosxlaparrilla-milanesamilanesasmilanesa-a-caballo-2.jpg',
    isSpicy: true
  },

  // SANDWICHES (8 productos: 5 sándwiches + 3 tostados) - Aumento de $1000
  {
    id: 's1',
    name: 'Milanesa Especial',
    description: 'Milanesa, jamón, queso, huevo, lechuga, tomate, papas',
    price: 10000,
    category: Category.SANDWICHES,
    image: 'https://laalemanacomidas.com.ar/wp-content/uploads/2020/04/180786-a3dd8eb3-b0db-4b1d-bf9f-83c55bc38593-1531908931.png',
    isSpicy: true
  },
  {
    id: 's2',
    name: 'Alta Mila',
    description: 'Milanesa, jamón, queso, huevo, lechuga, tomate, guacamole, papas',
    price: 18000,
    category: Category.SANDWICHES,
    image: 'https://www.paulinacocina.net/wp-content/uploads/2024/07/sandwich-de-milanesa-800x386.jpg',
    isSpicy: true
  },
  {
    id: 's3',
    name: 'Lomo Especial',
    description: 'Carne, jamón, queso, huevo, lechuga, tomate, papas',
    price: 10000,
    category: Category.SANDWICHES,
    image: 'https://www.circuitogastronomico.com/wp-content/uploads/2017/05/eltucumano4.jpg',
    isSpicy: true
  },
  {
    id: 's4',
    name: 'Alto Lomo',
    description: 'Carne, jamón, queso, huevo, lechuga, tomate, guacamole, papas',
    price: 18000,
    category: Category.SANDWICHES,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9KOzy4a2A9mNEuPZ05zgQxK40qmuEuHMgIw&s',
    isSpicy: true
  },
  {
    id: 's5',
    name: 'Lomo Cheddar',
    description: 'Carne, lechuga, tomate, cheddar, cebolla caramelizada, panceta, papas',
    price: 11500,
    category: Category.SANDWICHES,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtc0ZmD4UmkMg2uWnP5EXkyao2HsGunlBTIQ&s',
    isSpicy: true
  },
  {
    id: 's6',
    name: 'Jamón y Queso (Tostado)',
    description: 'Clásico tostado de jamón y queso',
    price: 6000,
    category: Category.SANDWICHES,
    image: 'https://img-global.cpcdn.com/recipes/59296a703611b07c/1200x630cq80/photo.jpg'
  },
  {
    id: 's7',
    name: 'Primavera (Tostado)',
    description: 'Tostado con ingredientes frescos de primavera',
    price: 6000,
    category: Category.SANDWICHES,
    image: 'https://www.gastrolabweb.com/u/fotografias/m/2021/4/19/f850x638-11907_89396_5050.jpg'
  },
  {
    id: 's8',
    name: 'Ternera (Tostado)',
    description: 'Tostado con ternera tierna',
    price: 6000,
    category: Category.SANDWICHES,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ6Rgsp5PHd4Aq0vur1QeiX7k1iYY8nWnzlg&s'
  },

  // PICADAS (2 productos) - Aumento de $1000
  {
    id: 'pic1',
    name: 'Picada para 2 Personas',
    description: 'Jamón, queso, salame, mila, papas frita, snacks de pollo, panchuque, empanada jyq, aceitunas',
    price: 24000,
    category: Category.PICADAS,
    image: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTExMWFRUXGBgYGBgYGRgYGRsXIBoYHhgYGh4dHiggGx0mGxoaITEiJSkrLi4uGCAzODMtNygtLisBCgoKDg0OGxAQGi8lHyUtLS0tLS0tNS8tLS0tLS0tLS0tLy0tLS0tLS8tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAOEA4QMBIgACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAAFAgMEBgcAAQj/xABCEAABAgMFBQYFAgUCBgIDAAABAhEAAyEEBRIxQQYiUWFxEzKBkaHwQlKxwdHh8QcUI2JygqIVM1OSstJzsxYXNP/EABkBAAMBAQEAAAAAAAAAAAAAAAECAwQABf/EACgRAAICAgIBBAICAwEAAAAAAAABAhEDIRIxQQQTMlEicWGBkcHhQv/aAAwDAQACEQMRAD8AKYmzhu1SRMQtKslJI6OIWkcYdlpA4RkNJhd72YoWpJzBIPUQR2Ynbq08CCPH9vWCv8RrDhndoBRYfxyPvnFb2fnYZwHzAp+/29Yq9xEWpB20S3nAMk9pKUgBTgODxFQGVpweH7DNKpYV2a1Jm2eZIIQkllgnA7ktVRqT8PKHZkhKwywCMxyPIwYuw4EgIAowAyELGRSUC57PoCVIUovNMpMtTfKl1OehVr80PWsstQ5nrnT0iDs+o43BBHxK+YtRIHygMX1gneKBjJ4gH0b7QZ9Cx7GJZMPdmD19IaJ019+cOSy3v7RIYA7VXT20tjmHY6xVtk7/AF2aaZE0kIVQvpwPURpgAOcUbbrZ5x20sORn04jjAasKZZ7htjzZkmZhwrBBA7pxZKA/uHqDFRvi7Jl3z8Yqh8/UGA92X8tJQrNcsMR8yHp4g+rRp15pRbrEmaGOJIBPDn4GJteGUTrZV7deKZVskWsdycAJjfNx8frGkrmAhKxUKGY+sY7Ls5XImWZeaHKTq4qCIv8/w/2'
  },
  {
    id: 'pic2',
    name: 'Picada para 4 Personas',
    description: 'Jamón, queso, salame, albóndigas, empanadas de jyq, papas fritas, snacks de pollo, panchuque, aceitunas',
    price: 29000,
    category: Category.PICADAS,
    image: 'https://exclusivecheese.com.ar/wp-content/uploads/2024/08/Picada-Portena-Grande-02-scaled.webp'
  },

  // PROMOS (18 productos) - Aumento de $2000
  {
    id: 'promo1',
    name: '2 Zapping',
    description: '2 Zapping Doble por este precio',
    price: 19000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo2',
    name: '1 Zapping + 1 Muzza',
    description: 'Zapping Doble + Pizza Muzza',
    price: 17000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo3',
    name: '1 Zapping + 1 Especial',
    description: 'Zapping Doble + Pizza Especial',
    price: 18000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo4',
    name: '1 Zapping + 1 Docena Empanadas',
    description: 'Zapping Doble + Docena de Empanadas JyQ',
    price: 18000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo5',
    name: '2 Burguer Especial',
    description: '2 Burguer Especial',
    price: 13000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo6',
    name: '2 Paty Especial',
    description: '2 Paty Especial',
    price: 16000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo7',
    name: '1 Lomo + 1 Burguer',
    description: 'Lomo Especial + Burguer Especial',
    price: 16000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo8',
    name: '1 Lomo + 1 Mila',
    description: 'Lomo Especial + Milanesa Especial',
    price: 19000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo9',
    name: '1 Mila + 1 Cajita Feliz',
    description: 'Milanesa Especial + Cajita Feliz para Niños',
    price: 22000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo10',
    name: '1 Alta Mila + 1 Paty Doble',
    description: 'Alta Mila + Paty Doble',
    price: 25000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo11',
    name: '1 Muzza + 1 Especial',
    description: 'Pizza Muzza + Pizza Especial',
    price: 17500,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo12',
    name: '1 Especial + 1 Napolitana',
    description: 'Pizza Especial + Pizza Napolitana',
    price: 16000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo13',
    name: '1 Napolitana + 1 Choclo',
    description: 'Pizza Napolitana + Pizza Choclo',
    price: 17000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo14',
    name: '1 Especial + 1 Calabresa',
    description: 'Pizza Especial + Pizza Calabresa',
    price: 19000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo15',
    name: '1 Palmitos + 1 Fugaceta',
    description: 'Pizza Palmitos + Pizza Fugaceta',
    price: 20000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo16',
    name: '1 Atún + 1 Choclo',
    description: 'Pizza Atún + Pizza Choclo',
    price: 21000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo17',
    name: '1 Roquefort + 1 Rúcula',
    description: 'Pizza Roquefort + Pizza Rúcula',
    price: 21000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },
  {
    id: 'promo18',
    name: '1 Argentina + 1 Fugaza',
    description: 'Pizza Argentina + Pizza Fugaza',
    price: 22000,
    category: Category.PROMOS,
    image: 'https://c8.alamy.com/comp/G27DXK/promo-grunge-rubber-stamp-on-white-background-vector-illustration-G27DXK.jpg',
    isSpicy: true
  },

  // CAJITA FELIZ (1 producto) - Aumento de $1000
  {
    id: 'cf1',
    name: 'Cajita Feliz para Niños',
    description: 'Papas fritas y snacks de pollo',
    price: 6500,
    category: Category.CAJITA_FELIZ,
    image: 'https://png.pngtree.com/thumb_back/fh260/background/20240916/pngtree-fried-chicken-nuggets-with-french-fries-and-sauce-on-table-in-image_16214408.jpg'
  }
];

export const GALLERY_IMAGES = [
  {
    src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx7r5KGzyVJcQEJK2HwpA19xsZbjolkKz19w&s',
    alt: 'Hamburguesa Doble',
    span: 'md:col-span-2 md:row-span-2'
  },
  {
    src: 'https://betos.com.ar/wp-content/uploads/2019/08/pizza-muzarella.png',
    alt: 'Pizza',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    src: 'https://www.circuitogastronomico.com/wp-content/uploads/2017/05/eltucumano4.jpg',
    alt: 'Lomito especial',
    span: 'md:col-span-1 md:row-span-2'
  },
  {
    src: 'https://chefeel.com/chefgeneralfiles/2024/08/burger3-880x877.jpg',
    alt: 'Burguer Especial',
    span: 'md:col-span-1 md:row-span-1'
  },
];