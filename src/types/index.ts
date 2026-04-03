export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  thumbnail: string;
  images: string[];
};


export type SearchProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};

export type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
};

export type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export type FilterBarProps = {
  category?: string;
  onCategoryChange?: (value: string) => void;
  categories?: string[];
};

export type EmptyStateProps = {
  message?: string;
};

export type ErrorStateProps = {
  message?: string;
  onRetry?: () => void;
};