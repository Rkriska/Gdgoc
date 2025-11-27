"use client";

import TopBar from "../components/topbar";
import Header from "../components/Header";
import PathIndicator from "../components/PathIndicator";
import FeaturedBook from "../components/FeaturedBook";
import HorizontalBookScroll from "../components/HorizontalBookScroll";
import { useNewArrivals } from "../hooks/useNewArrivals";
import { usePopularBooks } from "../hooks/usePopular";

export default function Home() {
  const {
    newArrivals,
    loading: newArrivalsLoading,
    error: newArrivalsError,
  } = useNewArrivals(10);
  const {
    popularBooks,
    loading: popularBooksLoading,
    error: popularBooksError,
  } = usePopularBooks(10);

  // Tampilkan error jika ada
  if (newArrivalsError || popularBooksError) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <TopBar />
        <Header />
        <PathIndicator />
        <div className="container mx-auto px-4 py-8 text-center">
          <div className="text-red-500 bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
            <p className="font-bold">Error loading books</p>
            {newArrivalsError && <p>New Arrivals: {newArrivalsError}</p>}
            {popularBooksError && <p>Popular Books: {popularBooksError}</p>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <TopBar />
      <Header />
      <PathIndicator />

      {/* Featured Book Carousel */}
      <FeaturedBook />

      {/* New Arrivals Section */}
      <HorizontalBookScroll
        title="New Arrivals"
        books={newArrivals}
        loading={newArrivalsLoading}
      />

      {/* Popular Books Section */}
      <HorizontalBookScroll
        title="Popular Books"
        books={popularBooks}
        loading={popularBooksLoading}
      />

      {/* Fallback jika tidak ada buku */}
      {!newArrivalsLoading &&
        !popularBooksLoading &&
        newArrivals.length === 0 &&
        popularBooks.length === 0 && (
          <div className="container mx-auto px-4 py-8 text-center">
            <div className="text-gray-500 dark:text-gray-400 p-8">
              <p className="text-2xl mb-4">📚</p>
              <p>No books available at the moment.</p>
            </div>
          </div>
        )}
    </main>
  );
}
