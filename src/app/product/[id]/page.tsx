import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/Button";
import { getProductById } from "@/lib/api/getProductById";
import { Product } from "@/types";

type Props = {
  params: {
    id: string;
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const id = await params.id;
    const product = await getProductById(id);

    return {
      title: product.title,
      description: product.description,
      openGraph: {
        title: product.title,
        description: product.description,
        images: [
          {
            url: product.thumbnail || "/fallback.png",
            width: 800,
            height: 600,
            alt: product.title,
          },
        ],
      },
    };
  } catch {
    return {
      title: "Product not found",
      description: "This product does not exist",
    };
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params; 

  let product: Product;

  try {
    product = await getProductById(id);
  } catch {
    return notFound();
  }

  return (
    <AppLayout>
      <div className="flex flex-col flex-1 items-center bg-zinc-50">
        <main className="w-full max-w-6xl px-4 py-10 flex flex-col gap-6">
          {/* Breadcrumb */}
          <div className="text-sm text-gray-600">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-black">{product.title}</span>
          </div>

          {/* Back Button */}
          <Link
            href="/"
            className="text-sm text-blue-600 hover:underline w-fit">
            ← Back to Products
          </Link>

          {/* Main Section */}
          <div className="grid gap-8 md:grid-cols-2">
            {/* Image */}
            <div className="relative w-full h-80 bg-gray-200 rounded-lg overflow-hidden">
              {product.thumbnail ? (
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col gap-4">
              <h1 className="text-2xl font-semibold text-black">
                {product.title}
              </h1>

              <p className="text-lg font-medium text-black">${product.price}</p>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>{product.category}</span>
                <span>⭐ {product.rating}</span>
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
              {product.description}
            </p>
          </div>
        </main>
      </div>
    </AppLayout>
  );
}
