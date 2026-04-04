"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "@/app/hooks/useDebounce";
import { useEffect, useState } from "react";

export function useProductSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [price, setPrice] = useState(searchParams.get("price") || "");
  const [rating, setRating] = useState(searchParams.get("rating") || "");

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    const current = new URLSearchParams(searchParams.toString());
    const next = new URLSearchParams();

    if (debouncedSearch) next.set("search", debouncedSearch);
    if (category) next.set("category", category);
    if (price) next.set("price", price);
    if (rating) next.set("rating", rating);

    if (current.toString() === next.toString()) return;

    router.replace(`/?${next.toString()}`);
  }, [debouncedSearch, category, price, rating, router, searchParams]);

  return {
    search,
    setSearch,
    category,
    setCategory,
    price,
    setPrice,
    rating,
    setRating,
  };
}
