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
  {
  id: "long-island-ice-tea",
  name: "Long Island Iced Tea",
  recipe: [
    {
      quantity: 15,
      ingredient: "Vodka",
    },
    {
      quantity: 15,
      ingredient: "White Rum",
    },
    {
      quantity: 15,
      ingredient: "Gin",
    },
    {
      quantity: 15,
      ingredient: "Tequila",
    },
    {
      quantity: 15,
      ingredient: "Triple Sec",
    },
    {
      quantity: 25,
      ingredient: "Lemon Juice",
    },
    {
      quantity: 12,
      ingredient: "Simple Syrup",
    },
    {
      quantity: 0,
      ingredient: "Cola (Top up)",
    },
  ],
  method: "Simple syrup + lime juice + taquila at the bottom. shake together with ice the remaining spirits and throw ice in the glass and pour coke just above half and throw the shaken spirits in top",
  glass: "Highball",
  garnish: "Lemon Wheel",
  photo: "/images/long-island-ice-tea.jpg",
}
];