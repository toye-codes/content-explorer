import { GetItemsParams } from "@/types";


export async function getProduct({
  limit = 20,
  skip = 0,
  search,
  category,
}: GetItemsParams) {
  let url = process.env.BASE_URL || "https://dummyjson.com/products";

  if (search) {
    url = `${url}/search?q=${search}`;
  } else if (category) {
    url = `${url}/category/${category}`;
  } else {
    url = `${url}?limit=${limit}&skip=${skip}`;
  }

  const res = await fetch(url, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch items");
  }

  const data = await res.json();

  return {
    items: data.products,
    total: data.total,
    skip: data.skip,
    limit: data.limit,
  };
}
