import Link from "next/link";

import { Button } from "@/components/Button";

export default function ProductDetailPage() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50">
      <main className="w-full max-w-6xl px-4 py-10 flex flex-col gap-6">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-600">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-black">Product Name</span>
        </div>

        {/* Main Section */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Image */}
          <div className="w-full h-80 bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-gray-500">Image</span>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-semibold text-black">Product Title</h1>

            <p className="text-lg font-medium text-black">$0.00</p>

            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>Category</span>
              <span>⭐ 0.0</span>
            </div>

            <Button className="mt-4 px-5 py-2.5 bg-black text-white rounded-lg text-sm font-medium hover:opacity-80 transition">
              Add to Cart
            </Button>
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-black">Description</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Product description goes here...
          </p>
        </div>
      </main>
    </div>
  );
}
