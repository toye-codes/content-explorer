import { SearchProps } from "@/types";

export const SearchBar = ({
  value,
  // onChange,
  placeholder = "",
  className = "",
}: SearchProps) => {
  return (
    <input
      type="text"
      value={value}
      // onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`
        w-full px-4 py-2.5
        border-2 border-gray-300 shadow-sm
        rounded-lg
        bg-white text-black
        placeholder:text-gray-500
        outline-none
        focus:ring-2 focus:ring-black
        transition
        ${className}
      `}
    />
  );
};
