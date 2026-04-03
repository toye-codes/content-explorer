import { CardProps } from "@/types";

export const Card = ({ children, className = "" }: CardProps) => {
  return (
    <div
      className={`border border-black rounded-xl bg-white p-4 transition hover:shadow-md ${className} `}>
      {children}
    </div>
  );
};
