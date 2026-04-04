
export async function getCategories() {
    const res = await fetch(`https://dummyjson.com/products/categories`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) throw new Error("Failed to fetch categories");

    return res.json();
}