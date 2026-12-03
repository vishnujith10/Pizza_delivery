import { LOCAL_PIZZA_IMAGES } from "./utils/pizzaImages";

const pizzas = [
  {
    name: "PEPPER BARBECUE CHICKEN",
    variants: ["small", "medium", "large"],
    prices: [
      {
        small: 200,
        medium: 350,
        large: 400,
      },
    ],
    category: "nonveg",
    image: LOCAL_PIZZA_IMAGES["PEPPER BARBECUE CHICKEN"],
    description: "a non-vegetarian pizza from Domino's that's made with a blend of spices, chicken, crispy crusts, and stringy cheese",
  },
  {
    name: "FARM HOUSE",
    variants: ["small", "medium", "large"],
    prices: [
      {
        small: 150,
        medium: 250,
        large: 350,
      },
    ],
    category: "veg",
    image: LOCAL_PIZZA_IMAGES["FARM HOUSE"],
    description: "A pizza that goes ballistic on veggies! Check out this mouth watering overload of crunchy, crisp capsicum, succulent mushrooms and fresh tomatoes",
  },
  {
    name: "MEXICAN GREEN WAVE",
    variants: ["small", "medium", "large"],
    prices: [
      {
        small: 150,
        medium: 250,
        large: 350,
      },
    ],
    category: "veg",
    image: LOCAL_PIZZA_IMAGES["MEXICAN GREEN WAVE"],
    description: "A pizza loaded with crunchy onions, crisp capsicum, juicy tomatoes and jalapeno with a liberal sprinkling of exotic Mexican herbs.",
  },
  {
    name: "CHICKEN GOLDEN DELIGHT",
    variants: ["small", "medium", "large"],
    prices: [
      {
        small: 200,
        medium: 350,
        large: 400,
      },
    ],
    category: "nonveg",
    image: LOCAL_PIZZA_IMAGES["CHICKEN GOLDEN DELIGHT"],
    description: "Mmm! Barbeque chicken with a topping of golden corn loaded with extra cheese. Worth its weight in gold!",
  },
  {
    name: "NON VEG SUPREME",
    variants: ["small", "medium", "large"],
    prices: [
      {
        small: 200,
        medium: 350,
        large: 400,
      },
    ],
    category: "nonveg",
    image: LOCAL_PIZZA_IMAGES["NON VEG SUPREME"],
    description: "Bite into supreme delight of Black Olives, Onions, Grilled Mushrooms, Pepper BBQ Chicken, Peri-Peri Chicken, Grilled Chicken Rashers",
  },
  {
    name: " CHICKEN PEPPERONI",
    variants: ["small", "medium", "large"],
    prices: [
      {
        small: 200,
        medium: 350,
        large: 400,
      },
    ],
    category: "nonveg",
    image: LOCAL_PIZZA_IMAGES["CHICKEN PEPPERONI"],
    description: "A classic American taste! Relish the delectable flavor of Chicken Pepperoni, topped with extra cheese",
  },
];
export default pizzas;
