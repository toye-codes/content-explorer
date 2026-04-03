import { ErrorStateProps } from "@/types";

export const ErrorState = ({
  message = "Something went wrong. Please try again.",
  onRetry,
}: ErrorStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <h2 className="text-lg font-semibold text-red-600">
        Oops, an error occurred
      </h2>
      <p className="mt-2 text-sm text-gray-500">{message}</p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 rounded bg-black px-4 py-2 text-white">
          Retry
        </button>
      )}
    </div>
  );
};
