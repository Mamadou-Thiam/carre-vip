export const CATEGORIES = [
  { id: 'entrees', label: 'Entrées', icon: 'leaf' },
  { id: 'viandes', label: 'Viandes', icon: 'meat' },
  { id: 'poulets', label: 'Poulets', icon: 'chicken' },
  { id: 'good-food', label: 'Good Food', icon: 'burger' },
  { id: 'plats', label: 'Nos plats', icon: 'pasta' },
  { id: 'pizzas', label: 'Pizzas', icon: 'pizza' },
  { id: 'poissons', label: 'Poissons & fruits de mer', icon: 'fish' },
  { id: 'desserts', label: 'Desserts', icon: 'dessert' },
  { id: 'cocktails-alcool', label: 'Cocktails alcoolisés', icon: 'cocktail' },
  { id: 'cocktails-sans-alcool', label: 'Cocktails sans alcool', icon: 'mocktail' },
];

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&h=600&q=75`;

export const MENU_ITEMS = [
  // Entrées
  { id: 'e1', category: 'entrees', name: 'Salade César', description: '', price: 6000, image: img('photo-1546793665-c74683f339c1') },
  { id: 'e2', category: 'entrees', name: 'Crevettes sautées', description: '', price: 6000, image: img('photo-1565680018434-b513d5e5fd47') },
  { id: 'e3', category: 'entrees', name: 'Calamar sauté', description: '', price: 7000, image: img('photo-1599487488170-d11ec9c172f0') },
  { id: 'e4', category: 'entrees', name: 'Salade avocat crevette', description: 'Avocat, crevettes fraîches.', price: 7000, image: img('photo-1512621776951-a57141f2eefd') },
  { id: 'e5', category: 'entrees', name: 'Salade tomate mozzarella', description: 'Tomate, mozzarella.', price: 8000, image: img('photo-1608897013039-887f21d8c804') },
  { id: 'e6', category: 'entrees', name: 'Croustini aux saumons assortis / nems', description: 'Saumons assortis, nems croustillants.', price: 9000, image: img('photo-1607330289024-1535c6b4e1c1') },

  // Viandes
  { id: 'v1', category: 'viandes', name: 'Brochette de bœuf', description: '', price: 10000, image: img('photo-1555939594-58d7cb561ad1') },
  { id: 'v2', category: 'viandes', name: "Côte d'agneau grillée", description: '', price: 12000, image: img('photo-1544025162-d76694265947') },
  { id: 'v3', category: 'viandes', name: 'Entrecôte braisée (grillée)', description: '', price: 12000, image: img('photo-1600891964092-4316c288032e') },
  { id: 'v4', category: 'viandes', name: 'Filet de bœuf', description: 'Émincé de filet grillé, salade, sauce pesto, parmesan.', price: 12000, image: img('photo-1588168333986-5078d3ae3976') },
  { id: 'v5', category: 'viandes', name: 'Côte de bœuf grillée', description: '', price: 14000, image: img('photo-1558030006-450675393462') },
  { id: 'v6', category: 'viandes', name: "Souris d'agneau", description: '', price: 22000, image: img('photo-1574484284002-952d92456975') },
  { id: 'v7', category: 'viandes', name: 'Pigeon', description: '', price: 8000, image: img('photo-1504674900247-0877df9cc836') },

  // Poulets
  { id: 'p1', category: 'poulets', name: 'Poulet braisé', description: 'Entier.', price: 12000, image: img('photo-1598103442097-8b74394b95c6') },
  { id: 'p2', category: 'poulets', name: '1/2 poulet braisé', description: '', price: 6000, image: img('photo-1532550907401-a500c9a57435') },
  { id: 'p3', category: 'poulets', name: 'Brochette de poulet', description: '', price: 8000, image: img('photo-1603360946369-dc9bb6258143') },
  { id: 'p4', category: 'poulets', name: 'Poulet pané entier', description: '', price: 14000, image: img('photo-1626645738196-c2a7c87a8f58') },
  { id: 'p5', category: 'poulets', name: '1/2 poulet pané', description: '', price: 8000, image: img('photo-1562967914-608f82629710') },
  { id: 'p6', category: 'poulets', name: 'Mix poulet KFC', description: '', price: 9000, image: img('photo-1569058242253-92a9c755a0ec') },
  { id: 'p7', category: 'poulets', name: 'Poulet à la crème', description: 'Accompagné de riz.', price: 10000, image: img('photo-1604908176997-125f25cc6f3d') },

  // Good Food
  { id: 'g1', category: 'good-food', name: 'Tacos', description: 'Viande, poulet, merguez.', price: 2500, image: img('photo-1565299585323-38d6b0865b47') },
  { id: 'g2', category: 'good-food', name: 'Tacos mix', description: '', price: 3500, image: img('photo-1551504734-5ee1c4a1479b') },
  { id: 'g3', category: 'good-food', name: 'Burger assiette', description: '', price: 4000, image: img('photo-1568901346375-23c9450c58cd') },
  { id: 'g4', category: 'good-food', name: 'Norvégienne', description: '', price: 2000, image: img('photo-1528735602780-2552fd46c7af') },
  { id: 'g5', category: 'good-food', name: 'Chawarma', description: '', price: 2000, image: img('photo-1529006557810-274b9b2fc783') },
  { id: 'g6', category: 'good-food', name: 'Crêpe', description: 'Poulet, jambon, viande hachée.', price: 3000, image: img('photo-1519676867240-f03562e64548') },
  { id: 'g7', category: 'good-food', name: 'Crêpe fruits de mer', description: '', price: 4000, image: img('photo-1598214886806-c87b84b7078b') },
  { id: 'g8', category: 'good-food', name: 'Sandwich américain', description: 'Toast, viande, salade, tomate, sauce.', price: 5500, image: img('photo-1553909489-cd47e0907980') },
  { id: 'g9', category: 'good-food', name: 'Thiéré tous les vendredis + lait', description: 'Tous les vendredis, servi avec du lait.', price: 5000, image: img('photo-1590301157890-4810ed352733') },

  // Nos plats
  { id: 'pl1', category: 'plats', name: 'Tagliatelles au poulet', description: '', price: 8000, image: img('photo-1621996346565-e3dbc646d9a9') },
  { id: 'pl2', category: 'plats', name: 'Tagliatelles aux gambas', description: '', price: 12000, image: img('photo-1563379926898-05f4575a45d8') },
  { id: 'pl3', category: 'plats', name: 'Tagliatelles à la carbonara', description: '', price: 8000, image: img('photo-1612874742237-6526221588e3') },
  { id: 'pl4', category: 'plats', name: 'Tagliatelles sauce pesto', description: '', price: 8000, image: img('photo-1473093295043-cdd812d0e601') },
  { id: 'pl5', category: 'plats', name: 'Penne au fromage', description: '', price: 8000, image: img('photo-1551183053-bf91a1d81141') },
  { id: 'pl6', category: 'plats', name: 'Spaghetti bolognaise', description: '', price: 8000, image: img('photo-1622973536968-3ead9e780960') },

  // Pizzas
  { id: 'pz1', category: 'pizzas', name: 'Pizza Margarita', description: '', price: 5000, image: img('photo-1574071318508-1cdbab80d002') },
  { id: 'pz2', category: 'pizzas', name: 'Pizza Thon', description: '', price: 7000, image: img('photo-1565299624946-b28f40a0ae38') },
  { id: 'pz3', category: 'pizzas', name: 'Pizza Reine', description: '', price: 8000, image: img('photo-1593560708920-61dd98c46a4e') },
  { id: 'pz4', category: 'pizzas', name: 'Pizza 4 fromages', description: '', price: 8000, image: img('photo-1513104890138-7c749659a591') },
  { id: 'pz5', category: 'pizzas', name: 'Pizza Burger', description: 'Tomate, oignon, viande, sauce burger, mozzarella.', price: 8000, image: img('photo-1604382354936-07c5d9983bd3') },
  { id: 'pz6', category: 'pizzas', name: 'Pizza Chawarma', description: 'Tomate, oignon, viande, chawarma, mozzarella.', price: 8000, image: img('photo-1594007654729-407eedc4be65') },
  { id: 'pz7', category: 'pizzas', name: 'Pizza Poulet', description: 'Crème, oignon, tomate, poivron, mozzarella.', price: 10000, image: img('photo-1534308983496-4fabb1a015ee') },
  { id: 'pz8', category: 'pizzas', name: 'Pizza Penzo', description: "Sauce champignons, viande, jambon, légumes, fromage, jaune d'œuf.", price: 14000, image: img('photo-1595854341625-f33ee10dbf94') },
  { id: 'pz9', category: 'pizzas', name: 'Pizza Gambas', description: 'Gambas, oignon, tomate, poivron.', price: 12000, image: img('photo-1571407970349-bc81e7e96d47') },
  { id: 'pz10', category: 'pizzas', name: 'Calzone Cyclope', description: 'Tomate, jambon, œuf.', price: 10000, image: img('photo-1628824851921-3dce5eae7ed0') },
  { id: 'pz11', category: 'pizzas', name: 'Calzone Baltique', description: 'Tomate, mozzarella, saumon, crème.', price: 12000, image: img('photo-1536964549204-cce9eab227bd') },

  // Poissons et fruits de mer
  { id: 'sf1', category: 'poissons', name: 'Thiof braisé 700 g', description: '', price: 10000, image: img('photo-1519708227418-c8fd9a32b7a2') },
  { id: 'sf2', category: 'poissons', name: 'Thiof braisé 1 kg', description: '', price: 12000, image: img('photo-1485921325833-c519f76c4927') },
  { id: 'sf3', category: 'poissons', name: 'Dorade braisée 700 g', description: '', price: 8000, image: img('photo-1467003909585-2f8a72700288') },
  { id: 'sf4', category: 'poissons', name: 'Dorade braisée 1 kg', description: '', price: 12000, image: img('photo-1534080564583-6be75777b70a') },
  { id: 'sf5', category: 'poissons', name: 'Filet de lotte', description: '', price: 10000, image: img('photo-1485704686097-ed47f7263ca4') },
  { id: 'sf6', category: 'poissons', name: 'Calamar grillé', description: '', price: 8000, image: img('photo-1534604973900-c43ab4c2e0ab') },
  { id: 'sf7', category: 'poissons', name: 'Seiche à la provençale', description: '', price: 12000, image: img('photo-1559737558-2f5a35f4523b') },
  { id: 'sf8', category: 'poissons', name: 'Gambas grillées', description: '', price: 16000, image: img('photo-1625943553852-781c6dd46faa') },
  { id: 'sf9', category: 'poissons', name: 'Gambas Tongua', description: 'Gambas panées, sauce chermoula, salade, tomate.', price: null, priceLabel: 'Prix à confirmer', image: img('photo-1599084993091-1cb5c0721cc6') },

  // Desserts
  { id: 'd1', category: 'desserts', name: 'Chocolat fondant', description: '', price: 6500, image: img('photo-1624353365286-3f8d62daad51') },
  { id: 'd2', category: 'desserts', name: 'Salade de fruits', description: '', price: 5500, image: img('photo-1490474418585-ba9bad8fd0ea') },
  { id: 'd3', category: 'desserts', name: 'Crème brûlée', description: '', price: 6000, image: img('photo-1470324161839-ce2bb6fa6bc3') },
  { id: 'd4', category: 'desserts', name: 'Cheesecake', description: '', price: 6500, image: img('photo-1533134242443-d4fd215305ad') },
  { id: 'd5', category: 'desserts', name: 'Pain perdu', description: '', price: 5500, image: img('photo-1484723091739-30a097e8f929') },
  { id: 'd6', category: 'desserts', name: 'Crêpe Nutella', description: '', price: 4000, image: img('photo-1519676867240-f03562e64548') },
  { id: 'd7', category: 'desserts', name: 'Tiramisu', description: '', price: 6000, image: img('photo-1571877227200-a0d98ea607e9') },

  // Cocktails alcoolisés
  { id: 'ca1', category: 'cocktails-alcool', name: 'Mojito classique', description: 'Feuille de menthe, eau gazeuse, sucre, jus de citron, rhum blanc.', price: 6000, image: img('photo-1551538827-9c037cb4f32a') },
  { id: 'ca2', category: 'cocktails-alcool', name: 'Mojito Mania', description: 'Rhum, citron, menthe, eau gazeuse, fraise, passion, mangue, pêche, ananas, cranberry, gingembre.', price: 6000, image: img('photo-1575596510825-f748919a2bf7') },
  { id: 'ca3', category: 'cocktails-alcool', name: 'Despejito', description: 'Mojito, aromatisé, Desperados.', price: 6000, image: img('photo-1609345265499-2133bbeb6ce5') },
  { id: 'ca4', category: 'cocktails-alcool', name: 'Piña Colada', description: "Rhum blanc, rhum ambré, jus d'ananas, lait de coco.", price: 6000, image: img('photo-1582633987110-6b4ca265af1e') },
  { id: 'ca5', category: 'cocktails-alcool', name: 'Carré VIP', description: 'Vodka, tequila, rhum blanc, pomme, orange, passion.', price: 6000, image: img('photo-1536935338788-846bb9981813') },
  { id: 'ca6', category: 'cocktails-alcool', name: 'Margarita', description: 'Tequila, Cointreau, citron.', price: 6000, image: img('photo-1575023782549-62ca0d244b39') },
  { id: 'ca7', category: 'cocktails-alcool', name: 'Long Island', description: 'Vodka, tequila, gin, rhum, Cointreau, citron, Coca-Cola.', price: 6000, image: img('photo-1605270012917-bf157c5a9541') },
  { id: 'ca8', category: 'cocktails-alcool', name: 'Relax', description: 'Vodka, tequila, Cointreau, citron.', price: 6000, image: img('photo-1551024709-8f23befc6f87') },
  { id: 'ca9', category: 'cocktails-alcool', name: 'Tequila Sunrise', description: 'Tequila, jus d\'orange, sirop de grenadine.', price: 6000, image: img('photo-1560508179-b2c9a3f8e92b') },
  { id: 'ca10', category: 'cocktails-alcool', name: 'Gin Passion', description: 'Gin, jus de mangue, citron, passion, Curaçao.', price: 6000, image: img('photo-1560512823-829485b8bf24') },
  { id: 'ca11', category: 'cocktails-alcool', name: 'Gin Fizz', description: 'Gin, sucre de canne, eau gazeuse, jus de citron.', price: 6000, image: img('photo-1527661591475-527312dd65f5') },
  { id: 'ca12', category: 'cocktails-alcool', name: 'Red Carré', description: 'Rhum, bissap, gingembre, Blue Lagoon, vodka, Curaçao, citron.', price: 6000, image: img('photo-1486428263684-28ec9e4f2584') },
  { id: 'ca13', category: 'cocktails-alcool', name: 'Blue Hawaiienne', description: 'Ananas, rhum blanc, Curaçao, lait de coco.', price: 6000, image: img('photo-1563223771-5fe4038fbfc9') },
  { id: 'ca14', category: 'cocktails-alcool', name: 'Rainbow Paradise', description: 'Ananas, Malibu, Curaçao, fraise.', price: 6000, image: img('photo-1609951651556-5334e2706168') },
  { id: 'ca15', category: 'cocktails-alcool', name: 'Salam Mania', description: 'Red Bull, citron vert, rhum, tequila, vodka, Cointreau, gin, fraise, passion, pêche, cranberry, gingembre.', price: 6000, image: img('photo-1587223962930-cb7f31384c19') },
  { id: 'ca16', category: 'cocktails-alcool', name: 'Negroni', description: 'Campari, vermouth, gin.', price: 6000, image: img('photo-1551751299-1b51cab2694c') },
  { id: 'ca17', category: 'cocktails-alcool', name: 'Caipirinha', description: 'Cachaça, citron vert, sucre.', price: 6000, image: img('photo-1560963689-b5682b6440f8') },

  // Cocktails sans alcool
  { id: 'cs1', category: 'cocktails-sans-alcool', name: 'Virgin Mojito Mania', description: 'Citron, menthe, Sprite, fraise, passion, mangue, pêche, ananas, cranberry, gingembre.', price: 5000, image: img('photo-1513558161293-cdaf765ed2fd') },
  { id: 'cs2', category: 'cocktails-sans-alcool', name: 'Virgin Mojito classique', description: 'Citron, menthe, eau gazeuse.', price: 5000, image: img('photo-1546171753-97d7676e4602') },
  { id: 'cs3', category: 'cocktails-sans-alcool', name: 'Virgin Colada', description: "Orange, ananas, crème fraîche, lait de coco, fraise, grenadine.", price: 5000, image: img('photo-1534353473418-4cfa6c56fd38') },
  { id: 'cs4', category: 'cocktails-sans-alcool', name: 'Pink Carré', description: "Pomme, bouye, raisin, fraise, coco, crème fraîche, jus d'ananas, yaourt, velouté, glace coco.", price: 5000, image: img('photo-1502741224143-90386d7f8c82') },
  { id: 'cs5', category: 'cocktails-sans-alcool', name: 'Havana', description: 'Ananas, pomme, passion.', price: 5000, image: img('photo-1544145945-f90425340c7e') },
  { id: 'cs6', category: 'cocktails-sans-alcool', name: 'Piquant', description: 'Orange, ananas, pamplemousse, citron, gingembre, menthe.', price: 5000, image: img('photo-1499638673689-79a0b5115d87') },
  { id: 'cs7', category: 'cocktails-sans-alcool', name: 'Top Piquant', description: 'Citron, menthe, sucre, sirop de gingembre, miel.', price: 5000, image: img('photo-1595981267035-7b04ca84a82d') },
  { id: 'cs8', category: 'cocktails-sans-alcool', name: 'Carré VIP', description: 'Glace vanille, crème fraîche, ananas, banane, fraise, grenadine.', price: 5000, image: img('photo-1553530666-ba11a7da3888') },
  { id: 'cs9', category: 'cocktails-sans-alcool', name: 'Awalou', description: 'Glace chocolat, glace vanille, crème fraîche, lait.', price: 5000, image: img('photo-1572490122747-3968b75cc699') },
  { id: 'cs10', category: 'cocktails-sans-alcool', name: 'Bèguène', description: 'Mangue, ananas, citron, bouye.', price: 5000, image: img('photo-1623065422902-30a2d299bbe4') },
  { id: 'cs11', category: 'cocktails-sans-alcool', name: 'Salam Mania', description: 'Red Bull, citron vert, fraise, passion, pêche, cranberry, orange, ananas, gingembre.', price: 5000, image: img('photo-1603569283847-aa295f0d016a') },
  { id: 'cs12', category: 'cocktails-sans-alcool', name: 'Yellow Carré VIP', description: 'Mangue, ananas, orange, pêche, passion, anis, citron.', price: 5000, image: img('photo-1525385133512-2f3bdd039054') },
  { id: 'cs13', category: 'cocktails-sans-alcool', name: 'Aljana', description: 'Bouye, melon, carassole, lait, fraise.', price: 5000, image: img('photo-1481671703460-040cb8a2d909') },
  { id: 'cs14', category: 'cocktails-sans-alcool', name: 'Mbecke', description: "Pulpe d'ananas, pulpe d'orange, pulpe de passion, pulpe de fraise, banane, jus de goyave, jus de coco, ananas.", price: 5000, image: img('photo-1610970881699-44a5587cabec') },
];

export const formatPrice = (item) => {
  if (item.price == null) return item.priceLabel || 'Prix à confirmer';
  return item.price.toLocaleString('fr-FR') + ' FCFA';
};
