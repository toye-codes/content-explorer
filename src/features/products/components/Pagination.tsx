"use client";

import { useRouter, useSearchParams } from "next/navigation";

type Props = {
  page: number;
  totalPages: number;
};

export const Pagination = ({ page, totalPages }: Props) => {
  const router = useRouter();
  const params = useSearchParams();

  const goToPage = (newPage: number) => {
    const query = new URLSearchParams(params.toString());
    query.set("page", String(newPage));
    router.push(`/?${query.toString()}`);
  };

  return (
    <div className="w-full mt-8 text-white px-6 py-4 flex items-center justify-between rounded-lg">
      {/* Left: Page Info */}
      <span className="text-sm text-black">
        Page <span className="font-semibold">{page}</span> of{" "}
        <span className="font-semibold">{totalPages}</span>
      </span>

      {/* Right: Buttons */}
      <div className="flex gap-3">
        <button
          disabled={page === 1}
          onClick={() => goToPage(page - 1)}
          className="px-4 py-2 border bg-black border-white rounded hover:bg-gray-300 hover:text-black transition disabled:opacity-40 disabled:cursor-not-allowed">
          Prev
        </button>

        <button
          disabled={page >= totalPages} 
          onClick={() => goToPage(page + 1)}
          className="px-4 py-2 border border-white bg-black rounded hover:bg-gray-300 hover:text-black transition disabled:opacity-40 disabled:cursor-not-allowed">
          Next
        </button>
      </div>
    </div>
  );
};
