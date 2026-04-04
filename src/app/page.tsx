import AppLayout from "@/components/AppLayout";

import {ProductControls} from "@/features/products/components/ProductControls"
import { ProductGrid } from "@/features/products/components/ProductGrid";

import { getProduct } from "@/lib/api/getProduct";
import { getCategories } from "@/lib/api/getCategories";

export default async function Home({ searchParams }: { searchParams: { search?: string; category?: string } }) {
  const params = await searchParams;

  const categories = await getCategories();

  const data = await getProduct({
    search: params.search,
    category: params.category,
  });

  return (
    <AppLayout>
      <main className="w-full py-10 flex flex-col gap-6">
        {/* Header */}
        <div className="sticky top-0 z-10 space-y-4 py-4 px-4 w-full bg-white">
          <h1 className="text-2xl font-semibold text-black">
            Product Explorer
          </h1>
          {/* Show only on listing page */}
          <ProductControls categories={categories} />
        </div>

        <ProductGrid
          initialData={data}
          search={params.search}
          category={params.category}
        />
      </main>
    </AppLayout>
  );
}
