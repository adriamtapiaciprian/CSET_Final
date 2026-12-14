let menuItems = [
  {
    available: true,
    category: "Burgers",
    id: 1,
    price: 6.99,
    name: "Krabby Patty",
    image: "images/krabbyPatty1.jpg",
    description: "A delicious Krabby Patty with lettuce, tomato, and special sauce"
  },
  {
    available: true,
    category: "Burgers",
    id: 2,
    price: 9.49,
    name: "Double Krabby Patty",
    image: "images/krabbyPatty2.jpg",
    description: "A delicious double Krabby Patty with lettuce, tomato, and special sauce"
  },
  {
    available: true,
    category: "Burgers",
    id: 3,
    price: 7.49,
    name: "Cheesy Krabby Patty",
    image: "images/krabbyPatty3.jpg",
    description: "A delicious cheesy Krabby Patty with lettuce, tomato, and special sauce"
  },
  {
    available: true,
    category: "Burgers",
    id: 4,
    price: 7.49,
    name: "Pickle Lover Patty",
    image: "images/krabbyPatty4.jpg",
    description: "A delicious Krabby Patty with extra pickles, lettuce, tomato, and special sauce"
  },
  {
    available: true,
    category: "Sides",
    id: 5,
    price: 3.49,
    name: "Kelp Fries",
    image: "images/side1.jpg",
    description: "A delicious side of crispy kelp fries"
  },
  {
    available: true,
    category: "Sides",
    id: 6,
    price: 3.99,
    name: "Coral Bits",
    image: "images/side2.jpg",
    description: "A delicious side of crispy coral bits"
  },
  {
    available: true,
    category: "Sides",
    id: 7,
    price: 5.49,
    name: "Seaweed Salad",
    image: "images/side3.jpg",
    description: "A delicious side of fresh seaweed salad"
  },
  {
    available: true,
    category: "Sides",
    id: 8,
    price: 4.49,
    name: "Barnacle Rings",
    image: "images/side4.jpg",
    description: "A delicious side of crispy barnacle rings"
  },
  {
    available: true,
    category: "Combos",
    id: 9,
    price: 11.99,
    name: "Krusty Combo",
    image: "images/combo1.jpg",
    description: "Classic Krabby Patty, kelp fries, and a cold drink"
  },
  {
    available: true,
    category: "Combos",
    id: 10,
    price: 14.49,
    name: "Double Trouble Combo",
    image: "images/combo1.jpg",
    description: "Double Krabby Patty, kelp fries, and a cold drink"
  },
  {
    available: true,
    category: "Combos",
    id: 11,
    price: 12.49,
    name: "First Mate Combo",
    image: "images/combo1.jpg",
    description: "Classic Krabby Patty, barnacle rings, and a cold drink"
  },
  {
    available: true,
    category: "Combos",
    id: 12,
    price: 8.99,
    name: "Little Sailor Combo",
    image: "images/combo1.jpg",
    description: "Mini Krabby Patty, small kelp fries, and juice"
  },
  {
    available: true,
    category: "Drinks",
    id: 13,
    price: 4.49,
    name: "Kelp Shake",
    image: "images/drink3.jpg",
    description: "A creamy, refreshing kelp-flavored milkshake"
  },
  {
    available: true,
    category: "Drinks",
    id: 14,
    price: 2.99,
    name: "Jellyfish Juice",
    image: "images/drink2.jpg",
    description: "A sweet and refreshing jellyfish-inspired fruit juice"
  },
  {
    available: true,
    category: "Drinks",
    id: 15,
    price: 2.99,
    name: "Ocean Fizz",
    image: "images/drink4.jpg",
    description: "A refreshing sparkling soda with an ocean twist"
  },
  {
    available: true,
    category: "Drinks",
    id: 16,
    price: 3.49,
    name: "Lagoon Lemonade",
    image: "images/drink1.jpg",
    description: "Fresh lemonade with a sweet tropical flavor"
  },
  {
    available: true,
    category: "Specials",
    id: 17,
    price: 5.99,
    name: "Loaded Kelp Fries",
    image: "images/special4.jpg",
    description: "Crispy kelp fries topped with melted cheese and special sauce"
  },
  {
    available: true,
    category: "Specials",
    id: 18,
    price: 10.49,
    name: "Captain's Double",
    image: "images/special3.jpg",
    description: "A double Krabby Patty loaded with cheese, pickles, and captain's special sauce"
  },
  {
    available: true,
    category: "Specials",
    id: 19,
    price: 6.49,
    name: "Coral Crunch Box",
    image: "images/special2.jpg",
    description: "A crunchy combination of coral bits, kelp fries, and dipping sauce"
  },
  {
    available: true,
    category: "Specials",
    id: 20,
    price: 7.99,
    name: "Bikini Bottom Bowl",
    image: "images/special1.jpg",
    description: "A delicious bowl of fresh seaweed, vegetables, and crispy Krabby Patty pieces"
  },
  {
    available: true,
    category: "Specials",
    id: 21,
    price: 4.99,
    name: "Krusty Dog",
    image: "images/logo_krustykrab.png",
    description: "A grilled hot dog topped with mustard, ketchup, and crispy onions"
  },
  {
    available: true,
    category: "Specials",
    id: 22,
    price: 10.49,
    name: "Krabby Pizza",
    image: "images/logo_krustykrab.png",
    description: "A cheesy pizza topped with Krabby Patty pieces and special sauce"
  }
];

let savedMenu = localStorage.getItem("krustyKrabMenu");
if (savedMenu !== null) {
  menuItems = JSON.parse(savedMenu);
}

function saveMenu() {
  localStorage.setItem("krustyKrabMenu", JSON.stringify(menuItems));
}
