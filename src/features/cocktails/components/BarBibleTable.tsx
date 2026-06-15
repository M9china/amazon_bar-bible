import Image from "next/image";
import { Cocktail } from "../types";
interface Props {
  data: Cocktail[];
}

export const BarBibleTable = ({ data }: Props) => {
  return (
    <div>
      {data.map((cocktail) => (
        <div key={cocktail.id} className="overflow-x-auto mb-10 border rounded-md">
          <h1 className="font-bold text-lg px-4 py-2">{cocktail.name}</h1>

          <table key={cocktail.id} className="min-w-full ">
            <thead className="bg-gray-200 text-sm font-medium text-gray-900 border-t">
              <tr>
                <th className="border-r py-2 w-[8rem]">QTY</th>
                <th className="border-r py-2 w-[18rem]">INGREDIENT</th>
                <th className="border-r py-2 w-[16rem]">METHOD</th>
                <th className="border-r py-2 w-[14rem]">GLASS</th>
                <th className="border-r py-2 w-[12rem]">GARNISH</th>
                <th className="py-2 w-[10rem]">PHOTO</th>
              </tr>
            </thead>

            <tbody className="">
              <tr key={cocktail.id} className="border-t ">
                <td>
                  {cocktail.recipe.map((item) => (
                    <div key={item.ingredient} className="px-4 py-1 border-b border-r">
                      {item.quantity}ml
                    </div>
                  ))}
                </td>

                <td>
                  {cocktail.recipe.map((item) => (
                    <div key={item.ingredient} className="px-4 border-b border-r py-1">
                      {item.ingredient}
                    </div>
                  ))}
                </td>

                <td className="px-4 border-r">{cocktail.method}</td>

                <td className="px-4 border-r">{cocktail.glass}</td>

                <td className="px-4 border-r">{cocktail.garnish}</td>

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
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};
