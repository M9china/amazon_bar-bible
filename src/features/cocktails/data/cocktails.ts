import { Cocktail } from "../types";

export const cocktails: Cocktail[] = [
  {
    id: "margarita",
    name: "Margarita",
    recipe: [
      {
        quantity: 50,
        ingredient: "Tequila",
      },
      {
        quantity: 25,
        ingredient: "Triple Sec",
      },
      {
        quantity: 25,
        ingredient: "Lime Juice",
      },
    ],
    method: "Shake",
    glass: "Margarita Glass",
    garnish: "Lime Wheel",
    photo: "/images/margarita.jpg",
  },

  {
    id: "mojito",
    name: "Mojito",
    recipe: [
      {
        quantity: 50,
        ingredient: "White Rum",
      },
      {
        quantity: 25,
        ingredient: "Lime Juice",
      },
      {
        quantity: 10,
        ingredient: "Sugar Syrup",
      },
    ],
    method: "Build",
    glass: "Highball",
    garnish: "Mint Sprig",
    photo: "/images/mojito.jpg",
  },
];