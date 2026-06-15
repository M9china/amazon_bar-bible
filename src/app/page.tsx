import { BarBibleTable } from "@components/BarBibleTable";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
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
