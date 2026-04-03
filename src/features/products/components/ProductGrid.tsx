import { ProductCard } from "./ProductCard"; 
import { Product } from "@/types";

type Props = {
  products: Product[];
};

export const ProductGrid = ({ products }: Props) => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
