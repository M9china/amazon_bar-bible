import Image from "next/image";
import { Cocktail } from "../types";
interface Props {
  data: Cocktail[];
}

export const BarBibleTable = ({ data }: Props) => {
  return (
    <div className="overflow-x-auto border">
      <table className="min-w-full">
        <thead>
          <tr>
            <th className="border-r px-4 py-1">QTY</th>
            <th className="border-r px-4 py-1">INGREDIENT</th>
            <th className="border-r px-4 py-1">METHOD</th>
            <th className="border-r px-4 py-1">GLASS</th>
            <th className="border-r px-4 py-1">GARNISH</th>
            <th className="px-4 py-2">PHOTO</th>
          </tr>
        </thead>

        <tbody className="">
          {data.map((cocktail) => (
            <tr key={cocktail.id} className="border-t ">
              <td>
                {cocktail.recipe.map((item) => (
                  <div key={item.ingredient} className="px-4">
                    {item.quantity}ml
                  </div>
                ))}
              </td>

              <td>
                {cocktail.recipe.map((item) => (
                  <div key={item.ingredient} className="px-4">
                    {item.ingredient}
                  </div>
                ))}
              </td>

              <td className="px-4">{cocktail.method}</td>

              <td className="px-4">{cocktail.glass}</td>

              <td className="px-4">{cocktail.garnish}</td>

              <td>
                <Image
                  src={cocktail.photo}
                  alt={cocktail.name}
                  width={60}
                  height={60}
                  className="rounded-md flex items-center justify-center"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
