"use client";

import { SearchBar } from "./SearchBar";
import { FilterBar } from "./FilterBar";
import { useProductSearch } from "../hooks/useProductSearch";
import type { FilterBarProps } from "@/types";

type Props = {
  categories: FilterBarProps["categories"];
};

export function ProductControls({ categories }: Props) {
  const {
    search,
    setSearch,
    category,
    setCategory,
    price,
    setPrice,
    rating,
    setRating,
  } = useProductSearch();

  return (
    <div>
      <div className="max-w-md w-full">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      <FilterBar
        category={category}
        onCategoryChange={setCategory}
        price={price}
        onPriceChange={setPrice}
        rating={rating}
        onRatingChange={setRating}
        categories={categories}
      />
    </div>
  );
}
