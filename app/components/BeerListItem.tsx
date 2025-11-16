import type { Beer } from "~/utils/sample-beers";

type Props = {
  beer: Beer;
  isFavorite: boolean;
  onToggle: (beer: Beer) => void;
};

export function BeerListItem({ beer, isFavorite, onToggle }: Props) {
  return (
    <li className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{beer.name}</h3>
          <p className="text-sm text-gray-600">{beer.brewery}</p>
          <p className="mt-2 text-sm text-gray-700">{beer.description}</p>
          <span className="mt-2 inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            {beer.style}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onToggle(beer)}
          className={`rounded-md px-3 py-1.5 text-sm font-semibold shadow-sm border transition-colors ${
            isFavorite
              ? "bg-brand-600 text-white border-brand-600 hover:bg-brand-700"
              : "bg-white text-gray-800 border-gray-300 hover:border-brand-400"
          }`}
        >
          {isFavorite ? "Favorited" : "Favorite"}
        </button>
      </div>
    </li>
  );
}
