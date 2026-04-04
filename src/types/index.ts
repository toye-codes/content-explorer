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

type Category = {
  slug: string;
  name: string;
  url: string;
};



export type FilterBarProps = {
  categories: Category[];

  category?: string;
  onCategoryChange?: (value: string) => void;

  price?: string;
  onPriceChange?: (value: string) => void;

  rating?: string;
  onRatingChange?: (value: string) => void;

  stock?: string;
  onStockChange?: (value: string) => void;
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



export type EmptyStateProps = {
  message?: string;
};

export type ErrorStateProps = {
  message?: string;
  onRetry?: () => void;
};


export type GetItemsParams = {
  limit?: number;
  skip?: number;
  search?: string;
  category?: string;
};


export type ErrorProps = {
  error: Error;
  reset: () => void;
};