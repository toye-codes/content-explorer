"use client";

import Link from "next/link";

export const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {/* Title */}
      <h2 className="text-xl font-semibold text-black">No products found</h2>

      {/* Message */}
      <p className="mt-2 text-sm text-gray-500 max-w-sm">
        Try a different search or filter.
      </p>

      {/* Action */}
      <Link
        href="/"
        className="mt-6 inline-flex items-center justify-center rounded-md bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800">
        Back to Home
      </Link>
    </div>
  );
};
