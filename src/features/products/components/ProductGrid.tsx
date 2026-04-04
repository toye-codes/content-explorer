"use client";

import { useQuery } from "@tanstack/react-query";
import { ProductCard } from "./ProductCard";
import { EmptyState } from "./EmptyState";
import { ProductSkeleton } from "./ProductSkeleton";
import { Pagination } from "./Pagination";

import { getFilteredProducts } from "@/lib/api/helper/getFilteredProduct";
import { Product } from "@/types";

import { useSearchParams } from "next/navigation";

type Props = {
  initialData: {
    items: Product[];
    total: number;
  };
  search?: string;
  category?: string;
};

export const ProductGrid = ({ initialData }: Props) => {
  const searchParams = useSearchParams();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const price = searchParams.get("price") || "";
  const rating = searchParams.get("rating") || "";
  const page = Number(searchParams.get("page")) || 1;

  const limit = 20;
  const skip = (page - 1) * limit;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", search, category, price, rating, page],
    queryFn: () =>
      getFilteredProducts({
        search,
        category,
        price,
        rating,
        skip,
        limit,
      }),
    initialData,
  });

  const products = data?.items || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / limit);

  if (isLoading) return <ProductSkeleton />;
  if (isError) return <p>Something went wrong</p>;
  if (!products.length) return <EmptyState />;

  return (
    <>
      <div className="px-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            priority={index === 0}
          />
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} />
    </>
  );
};
