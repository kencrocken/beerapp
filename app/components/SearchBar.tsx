import { useForm } from "react-hook-form";

type SearchValues = {
  query: string;
};

type SearchBarProps = {
  defaultQuery?: string;
  onSubmit: (values: SearchValues) => void;
  isSubmitting?: boolean;
};

export function SearchBar({ defaultQuery = "", onSubmit, isSubmitting = false }: SearchBarProps) {
  const { register, handleSubmit, watch } = useForm<SearchValues>({
    defaultValues: { query: defaultQuery }
  });

  const currentQuery = watch("query");

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm border border-gray-200"
    >
      <label className="text-sm font-medium text-gray-700" htmlFor="query">
        Find your next beer
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="query"
          type="text"
          className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-brand-500"
          placeholder="Search by name, style, or brewery"
          {...register("query")}
        />
        <button
          type="submit"
          className="inline-flex justify-center rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 disabled:opacity-60"
          disabled={isSubmitting || currentQuery.trim().length === 0}
        >
          {isSubmitting ? "Searching…" : "Search"}
        </button>
      </div>
    </form>
  );
}
