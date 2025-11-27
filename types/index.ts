export interface Book {
  id: string;
  title: string;
  category: string;
  price: number;
  originalPrice?: number;
  author?: string;
  description?: string;
  year?: number;
  pages?: number;
  publisher?: string;
}

export interface BookGridProps {
  title: string;
  books: Book[];
}
