export interface RecipeIngredient {
  quantity: number;
  ingredient: string;
}

export interface Cocktail {
  id: string;
  name: string;
  recipe: RecipeIngredient[];
  method: string;
  glass: string;
  garnish: string;
  photo: string;
}
