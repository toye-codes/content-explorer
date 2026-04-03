'use client'

import { FilterBarProps } from "@/types";

export const FilterBar = ({
  category,
  onCategoryChange,
  categories = [],
}: FilterBarProps) => {
  return (
    <div className="w-full flex">
      <select
        value={category}
        onChange={(e) => onCategoryChange?.(e.target.value)}
        className="px-3 sm:px-4 py-2.5 border-2 border-gray-300 shadow-md rounded-lg bg-white text-black text-sm outline-none">
        <option value="">All Categories</option>

        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
};
