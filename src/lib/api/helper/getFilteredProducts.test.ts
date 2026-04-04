import { getFilteredProducts } from "./getFilteredProduct";
import * as api from "@/lib/api/getProduct";

jest.spyOn(api, "getProduct").mockResolvedValue({
  items: [
    { id: 1, price: 30, rating: 4.5, stock: 10 },
    { id: 2, price: 80, rating: 3.5, stock: 0 },
    { id: 3, price: 150, rating: 4.8, stock: 5 },
  ],
  total: 3,
  skip: 0,
  limit: 20,
});

describe("getFilteredProducts", () => {
  it("filters by price (low)", async () => {
    const result = await getFilteredProducts({ price: "low" });

    expect(result.items.length).toBe(1);
    expect(result.items[0].price).toBeLessThan(50);
  });

  it("filters by rating", async () => {
    const result = await getFilteredProducts({ rating: "4" });

    expect(result.items.every((p) => p.rating >= 4)).toBe(true);
  });
});
