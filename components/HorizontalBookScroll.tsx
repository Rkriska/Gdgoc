"use client";

import { useRef } from "react";
import BookCard from "./BookCard";
import { Book } from "../types/api";

interface HorizontalBookScrollProps {
  title: string;
  books: Book[];
  loading?: boolean;
}

export default function HorizontalBookScroll({
  title,
  books,
  loading = false,
}: HorizontalBookScrollProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Skeleton dengan exact same dimensions
  if (loading) {
    return (
      <section className="py-8 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {title}
            </h2>
          </div>
          {/* Skeleton container dengan height yang konsisten */}
          <div className="flex gap-4 overflow-x-auto pb-4 min-h-[340px]">
            {[...Array(5)].map((_, index) => (
              <div key={index} className="flex-shrink-0 w-48 p-4 animate-pulse">
                <div className="w-full aspect-[3/4] bg-gray-300 dark:bg-gray-700 rounded-lg mb-3"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
                <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!books || books.length === 0) {
    return null;
  }

  return (
    <section className="py-8 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {title}
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 flex items-center justify-center transition-colors"
            >
              ←
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 flex items-center justify-center transition-colors"
            >
              →
            </button>
          </div>
        </div>

        {/* Container dengan min-height untuk prevent layout shift */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 min-h-[340px]"
        >
          {books.map((book) => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      </div>
    </section>
  );
}
