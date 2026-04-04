"use client";

import { FilterBarProps } from "@/types";

export const FilterBar = ({
  category = "",
  onCategoryChange,

  price = "",
  onPriceChange,

  rating = "",
  onRatingChange,

  categories = [],
}: FilterBarProps) => {
  return (
    <div className="w-full flex flex-wrap gap-3 mt-2">
      {/* Category */}
      <select
        value={category}
        onChange={(e) => onCategoryChange?.(e.target.value)}
        className="px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-black text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition">
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat.slug} value={cat.slug}>
            {cat.name}
          </option>
        ))}
      </select>

      {/* Price */}
      <select
        value={price}
        onChange={(e) => onPriceChange?.(e.target.value)}
        className="px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-black text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition">
        <option value="">All Prices</option>
        <option value="low">Under $50</option>
        <option value="mid">$50 - $100</option>
        <option value="high">Above $100</option>
      </select>

      {/* Rating */}
      <select
        value={rating}
        onChange={(e) => onRatingChange?.(e.target.value)}
        className="px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-black text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition">
        <option value="">All Ratings</option>
        <option value="4">4★ & above</option>
        <option value="3">3★ & above</option>
      </select>

    </div>
  );
};
