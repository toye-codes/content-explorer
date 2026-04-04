import { render, screen, fireEvent } from "@testing-library/react";
import { Pagination } from "@/features/products/components/Pagination";
import { useRouter, useSearchParams } from "next/navigation";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
}));

describe("Pagination", () => {
  const push = jest.fn();

  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({ push });
    (useSearchParams as jest.Mock).mockReturnValue({
      toString: () => "",
    });
  });

  it("disables Prev on first page", () => {
    render(<Pagination page={1} totalPages={5} />);
    expect(screen.getByText("Prev")).toBeDisabled();
  });

  it("disables Next on last page", () => {
    render(<Pagination page={5} totalPages={5} />);
    expect(screen.getByText("Next")).toBeDisabled();
  });

  it("navigates to next page", () => {
    render(<Pagination page={1} totalPages={5} />);

    fireEvent.click(screen.getByText("Next"));

    expect(push).toHaveBeenCalledWith("/?page=2");
  });
});
