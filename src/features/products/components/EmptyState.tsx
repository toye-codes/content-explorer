import { EmptyStateProps } from "@/types";

export const EmptyState = ({
  message = "No items found.",
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <h2 className="text-lg font-semibold">Nothing here</h2>
      <p className="mt-2 text-sm text-gray-500">{message}</p>
    </div>
  );
};
