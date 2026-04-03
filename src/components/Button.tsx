import { ButtonProps } from "@/types";

export const Button = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  className = "",
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        px-5 py-2.5
        rounded-lg
        bg-black text-white
        text-sm font-medium
        transition
        hover:opacity-80
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      {children}
    </button>
  );
};
