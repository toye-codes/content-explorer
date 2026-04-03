
import AppLayout from "@/components/AppLayout"
import { SearchBar } from "@/features/products/components/SearchBar"
import { ProductGrid } from "@/features/products/components/ProductGrid"; 
import { FilterBar } from "@/features/products/components/FilterBar";


export default function Home() {
  return (
    <AppLayout >
      <main className="w-full max-w-6xl px-4 py-10 flex flex-col gap-6">
        {/* Title */}
        <h1 className="text-2xl font-semibold text-black">Content Explorer</h1>

        {/* Search + Filter */}
        <div className="flex flex-row gap-4">
          <SearchBar placeholder="Search products..." />
          <FilterBar />
        </div>

        {/* Grid */}
        <ProductGrid products={[]} />
      </main>
    </AppLayout>
  );
}
