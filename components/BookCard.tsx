"use client";

import { Book } from "../types/api";
import { useState } from "react";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  const [imageError, setImageError] = useState(false);
  const price = book.details?.price || book.priceDisplay || "Rp -";
  const genre = book.category?.name || "Unknown Genre";

  return (
    <div className="flex-shrink-0 w-48 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-700">
      {/* Book Cover dengan reserved space */}
      <div className="mb-3 w-full aspect-[3/4] bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
        {book.cover_image && !imageError ? (
          <img
            src={book.cover_image}
            alt={book.title}
            width={192}
            height={256}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-gray-500 dark:text-gray-400 text-sm">
              No Cover
            </span>
          </div>
        )}
      </div>

      {/* Book Info */}
      <div className="space-y-2 min-h-[60px]">
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2 leading-tight">
          {book.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-xs">{genre}</p>
        <p className="text-green-600 dark:text-green-400 font-bold text-sm">
          {price}
        </p>
      </div>
    </div>
  );
}
