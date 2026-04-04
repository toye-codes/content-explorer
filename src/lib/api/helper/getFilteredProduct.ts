import { getProduct } from "../getProduct";
import { Product } from "@/types";

type Params = {
  search?: string;
  category?: string;
  price?: string;
  rating?: string;
  skip?: number;
  limit?: number;
};

export async function getFilteredProducts({
  search,
  category,
  price,
  rating,
  skip,
  limit,
}: Params) {
  const data = await getProduct({ search, category, skip, limit });

  let products: Product[] = data.items;

  if (price === "low") {
    products = products.filter((p) => p.price < 50);
  } else if (price === "mid") {
    products = products.filter((p) => p.price >= 50 && p.price <= 100);
  } else if (price === "high") {
    products = products.filter((p) => p.price > 100);
  }

  if (rating) {
    products = products.filter((p) => p.rating >= Number(rating));
  }


  return {
    ...data,
    items: products,
  };
}
