import { Book, BooksResponse, ApiFilters, GenreStats } from "../types/api";

const API_BASE_URL = "https://bukuacak-9bdcb4ef2605.herokuapp.com/api/v1";

// Helper functions
const extractYear = (date?: string): number | undefined => {
  if (!date) return undefined;
  const year = new Date(date).getFullYear();
  return isNaN(year) ? undefined : year;
};

const extractNumber = (str?: string): number | undefined => {
  if (!str) return undefined;
  const num = parseInt(str.replace(/[^\d]/g, ""));
  return isNaN(num) ? undefined : num;
};

const extractPrice = (price?: string): number | undefined => {
  if (!price) return undefined;
  return extractNumber(price.replace(/Rp\s*/gi, ""));
};

// Transform API data to Book interface
export const transformApiBook = (data: any): Book => {
  const { details, summary } = data;
  const priceDisplay = details?.price;

  return {
    _id: data._id,
    title: data.title,
    author: data.author,
    cover_image: data.cover_image,
    category: data.category,
    publisher: data.publisher,
    summary: data.summary,
    details: data.details,
    tags: data.tags || [],
    buy_links: data.buy_links || [],
    price: extractPrice(priceDisplay),
    priceDisplay,
    year: extractYear(details?.published_date),
    pages: extractNumber(details?.total_pages),
    isbn: details?.isbn?.trim(),
    description: summary, // No truncation here, handle in components
    language: details?.format,
  };
};

// Utility functions
export const formatPrice = (price?: number): string => {
  return price ? `Rp ${price.toLocaleString("id-ID")}` : "Harga tidak tersedia";
};

export const getDisplayPrice = (book: Book): string => {
  return book.priceDisplay || formatPrice(book.price);
};

// API Service
export const bukuacakAPI = {
  // Generic fetch with error handling
  async fetchAPI(
    endpoint: string,
    params: Record<string, any> = {}
  ): Promise<any> {
    const queryParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        queryParams.append(key, value.toString());
      }
    });

    const url = `${API_BASE_URL}/${endpoint}${
      queryParams.toString() ? `?${queryParams}` : ""
    }`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  },

  // Books
  async getBooks(filters: ApiFilters = {}): Promise<BooksResponse> {
    const data = await this.fetchAPI("book", filters);

    if (data.books && Array.isArray(data.books)) {
      data.books = data.books.map(transformApiBook);
    }

    return data;
  },

  async getBookById(id: string): Promise<Book> {
    if (!id) throw new Error("Book ID is required");
    const data = await this.fetchAPI(`book/${id}`);
    return transformApiBook(data);
  },

  async getRandomBook(filters?: {
    year?: number;
    genre?: string;
    keyword?: string;
  }): Promise<Book> {
    const data = await this.fetchAPI("random_book", filters);
    return transformApiBook(data);
  },

  async getMultipleRandomBooks(count: number = 4): Promise<Book[]> {
    try {
      const promises = Array.from({ length: count }, () =>
        this.getRandomBook()
      );
      return await Promise.all(promises);
    } catch {
      return [];
    }
  },

  // Genres
  async getGenreStats(): Promise<GenreStats[]> {
    return await this.fetchAPI("stats/genre");
  },

  // Special collections
  async getPopularBooks(limit: number = 8): Promise<Book[]> {
    try {
      return await this.getMultipleRandomBooks(limit);
    } catch {
      return [];
    }
  },

  async getNewArrivals(limit: number = 8): Promise<Book[]> {
    try {
      const currentYear = new Date().getFullYear();
      const response = await this.getBooks({
        sort: "newest",
        limit,
        year: currentYear,
      });
      return response.books;
    } catch {
      return await this.getMultipleRandomBooks(limit);
    }
  },

  async getBooksByYear(year: number, limit: number = 8): Promise<Book[]> {
    try {
      const response = await this.getBooks({ year, limit, sort: "newest" });
      return response.books;
    } catch {
      return [];
    }
  },
};
