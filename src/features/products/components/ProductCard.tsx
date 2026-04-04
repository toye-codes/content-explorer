import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Product } from "@/types";

type ProductCardProps = {
  product: Product;
  priority?: boolean; // 👈 control from parent
};

export const ProductCard = ({
  product,
  priority = false,
}: ProductCardProps) => {
  return (
    <Card className="flex flex-col gap-3 h-full">
      {/* Image */}
      <div className="relative w-full h-40 bg-gray-100 rounded-md overflow-hidden">
        {product.thumbnail ? (
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover"
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 300px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm text-gray-500">
            No Image
          </div>
        )}
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold text-black line-clamp-2">
        {product.title}
      </h3>

      {/* Price */}
      <p className="text-base font-medium text-black">${product.price}</p>

      {/* Metadata */}
      <div className="flex items-center justify-between text-xs text-gray-600">
        <span>{product.category}</span>
        <span>⭐ {product.rating}</span>
      </div>

      {/* Action */}
      <Link href={`/product/${product.id}`} className="mt-auto">
        <Button className="w-full">View Product</Button>
      </Link>
    </Card>
  );
};
