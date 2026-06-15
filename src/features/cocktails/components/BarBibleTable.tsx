import Image from 'next/image';
import { Cocktail } from '../types';
interface Props {
  data: Cocktail[];
}

export const BarBibleTable = ({ data }: Props) =>{
  return (
    <div className="overflow-x-auto rounded-xl border">
      <table className="min-w-full">
        <thead>
          <tr>
            <th>QTY</th>
            <th>INGREDIENT</th>
            <th>METHOD</th>
            <th>GLASS</th>
            <th>GARNISH</th>
            <th>PHOTO</th>
          </tr>
        </thead>

        <tbody>
          {data.map((cocktail) => (
            <tr key={cocktail.id}>
              <td>
                {cocktail.recipe.map((item) => (
                  <div key={item.ingredient}>
                    {item.quantity}ml
                  </div>
                ))}
              </td>

              <td>
                {cocktail.recipe.map((item) => (
                  <div key={item.ingredient}>
                    {item.ingredient}
                  </div>
                ))}
              </td>

              <td>{cocktail.method}</td>

              <td>{cocktail.glass}</td>

              <td>{cocktail.garnish}</td>

              <td>
                <Image
                  src={cocktail.photo}
                  alt={cocktail.name}
                  width={60}
                  height={60}
                  className="rounded-md"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}