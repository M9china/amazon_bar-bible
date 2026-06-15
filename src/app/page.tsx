import { BarBibleTable } from "@components/BarBibleTable";

export default function Home() {
  return (
    <div className="">
      <main className=" px-8 py-6">
      <BarBibleTable data={[
        {
          id: '1',
          name: "Margarita",
          recipe: [
            { ingredient: "Tequila", quantity: 50 },
            { ingredient: "Triple Sec", quantity: 25 },
            { ingredient: "Lime Juice", quantity: 25 },
          ],
          method: "Shake",
          glass: "Cocktail Glass",
          garnish: "Lime Wheel",
          photo: "/images/margarita.jpg",
        },
        {
          id: '2',
          name: "Mojito",
          recipe: [
            { ingredient: "White Rum", quantity: 50 },
            { ingredient: "Lime Juice", quantity: 25 },
            { ingredient: "Sugar Syrup", quantity: 10 },
          ],
          method: "Build",
          glass: "Highball Glass",
          garnish: "Mint Sprig",
          photo: "/images/mojito.jpg",
        },
      ]} />
      </main>
    </div>
  );
}
