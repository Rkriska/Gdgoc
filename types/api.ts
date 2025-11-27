export interface Book {
  _id: string;
  title: string;
  author: { name: string; url?: string };
  cover_image: string;
  category: { name: string | null; url?: string | null };
  year?: number;
  price?: number; // Format numeric untuk sorting/filtering
  priceDisplay?: string; // Format display asli "Rp 60,000"
  description?: string;
  rating?: number;
  pages?: number;
  language?: string;
  publisher?: string;
  isbn?: string;
  summary?: string;
  details?: {
    no_gm?: string;
    isbn?: string;
    price?: string;
    total_pages?: string;
    size?: string;
    published_date?: string;
    format?: string;
  };
  tags?: string[];
  buy_links?: Array<{
    store: string;
    url: string;
  }>;
}

export interface BooksResponse {
  books: Book[];
  totalPages: number;
  currentPage: number;
  totalBooks: number;
}

export interface GenreStats {
  _id: string;
  count: number;
}

export interface ApiFilters {
  page?: number;
  limit?: number;
  genre?: string;
  year?: number;
  keyword?: string;
  sort?:
    | "newest"
    | "oldest"
    | "titleAZ"
    | "titleZA"
    | "priceLowHigh"
    | "priceHighLow";
  _id?: string;
}
