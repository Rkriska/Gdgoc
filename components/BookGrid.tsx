"use client";

import { Book } from "../types/api";
import BookCard from "./BookCard";

interface BookGridProps {
  books: Book[];
  loading?: boolean;
  emptyMessage?: string;
}

export default function BookGrid({
  books,
  loading = false,
  emptyMessage = "Tidak ada buku yang ditemukan",
}: BookGridProps) {
  if (loading) {
    return (
      <div className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {[...Array(10)].map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="bg-gray-300 dark:bg-gray-700 h-48 rounded-lg mb-2"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-1"></div>
                <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              {emptyMessage}
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              Coba ubah filter pencarian Anda
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {books.map((book) => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      </div>
    </div>
  );
}
