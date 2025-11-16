import type { Beer } from "~/utils/sample-beers";
import { BeerListItem } from "./BeerListItem";

type Props = {
  beers: Beer[];
  favorites: Set<string>;
  onToggleFavorite: (beer: Beer) => void;
};

export function BeerList({ beers, favorites, onToggleFavorite }: Props) {
  if (beers.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 bg-white p-6 text-center text-gray-600">
        No beers match that search yet—try another name or style.
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {beers.map((beer) => (
        <BeerListItem
          key={beer.id}
          beer={beer}
          isFavorite={favorites.has(beer.id)}
          onToggle={onToggleFavorite}
        />
      ))}
    </ul>
  );
}
