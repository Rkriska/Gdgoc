"use client";

import { useState, useEffect } from "react";
import { useFeaturedBooks } from "../hooks/useFeaturedBooks";

export default function FeaturedBook() {
  const { featuredBooks, loading } = useFeaturedBooks();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (featuredBooks.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === featuredBooks.length - 1 ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [featuredBooks.length]);

  const nextBook = () => {
    setCurrentIndex((prev) =>
      prev === featuredBooks.length - 1 ? 0 : prev + 1
    );
  };

  const prevBook = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? featuredBooks.length - 1 : prev - 1
    );
  };

  if (loading) return <FeaturedBookSkeleton />;
  if (!featuredBooks.length) return null;

  const book = featuredBooks[currentIndex];
  const showArrows = featuredBooks.length > 1;

  return (
    <section className="py-12 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        <div className="outline outline-3 outline-green-500 rounded-2xl max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              {/* Book Cover dengan Arrows */}
              <div className="relative">
                <div className="w-64 h-80 md:w-72 md:h-96 rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-700">
                  {book.cover_image ? (
                    <img
                      src={book.cover_image}
                      alt={book.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-gray-500 dark:text-gray-400">
                        No Cover
                      </span>
                    </div>
                  )}
                </div>

                {showArrows && (
                  <>
                    <button
                      onClick={prevBook}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-all"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={nextBook}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-all"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </>
                )}
              </div>

              {/* Book Details */}
              <div className="flex-1 space-y-4">
                {/* Genre */}
                <div className="flex justify-end">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium">
                    {book.category?.name || "Unknown Genre"}
                  </span>
                </div>

                {/* Title & Author */}
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    {book.title}
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">
                    by{" "}
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      {book.author?.name}
                    </span>
                  </p>
                </div>

                {/* Price */}
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {book.details?.price || "Rp -"}
                </p>

                {/* Availability */}
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-green-600 dark:text-green-400 font-semibold">
                    In Stock
                  </span>
                </div>

                {/* Description */}
                {book.summary && (
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {book.summary.split(" ").slice(0, 30).join(" ")}
                    {book.summary.split(" ").length > 30 && "..."}
                  </p>
                )}

                {/* Book Details - Simple Conditional */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {book.pages || (
                    <div className="flex justify-between items-center py-1">
                      <span className="text-gray-600 dark:text-gray-400 text-sm">
                        Page:
                      </span>
                      <span className="text-gray-900 dark:text-white text-sm font-medium">
                        {book.pages}
                      </span>
                    </div>
                  )}
                  {book.publisher || (
                    <div className="flex justify-between items-center py-1">
                      <span className="text-gray-600 dark:text-gray-400 text-sm">
                        Publisher:
                      </span>
                      <span className="text-gray-900 dark:text-white text-sm font-medium">
                        {book.publisher}
                      </span>
                    </div>
                  )}
                  {book.isbn || (
                    <div className="flex justify-between items-center py-1">
                      <span className="text-gray-600 dark:text-gray-400 text-sm">
                        ISBN:
                      </span>
                      <span className="text-gray-900 dark:text-white text-sm font-medium">
                        {book.isbn}
                      </span>
                    </div>
                  )}
                  {book.year || (
                    <div className="flex justify-between items-center py-1">
                      <span className="text-gray-600 dark:text-gray-400 text-sm">
                        Published:
                      </span>
                      <span className="text-gray-900 dark:text-white text-sm font-medium">
                        {book.year}
                      </span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
                    Buy Now
                  </button>
                  <button className="p-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </button>
                  <button className="p-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Skeleton Loading
function FeaturedBookSkeleton() {
  return (
    <section className="py-12 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-48 mx-auto mb-2 animate-pulse"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-32 mx-auto animate-pulse"></div>
        </div>

        <div className="outline outline-3 outline-green-500 rounded-2xl max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <div className="w-64 h-80 md:w-72 md:h-96 bg-gray-300 dark:bg-gray-700 rounded-xl animate-pulse"></div>
              <div className="flex-1 space-y-4">
                <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-20 ml-auto animate-pulse"></div>
                <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-32 animate-pulse"></div>
                <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-24 animate-pulse"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-16 animate-pulse"></div>
                <div className="h-16 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="h-6 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"
                    ></div>
                  ))}
                </div>
                <div className="flex gap-3 pt-4">
                  <div className="h-12 bg-gray-300 dark:bg-gray-700 rounded w-32 animate-pulse"></div>
                  <div className="h-12 bg-gray-300 dark:bg-gray-700 rounded w-12 animate-pulse"></div>
                  <div className="h-12 bg-gray-300 dark:bg-gray-700 rounded w-12 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
