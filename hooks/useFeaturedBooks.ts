"use client";

import { useState, useEffect } from "react";
import { Book } from "../types/api";

export function useFeaturedBooks() {
  const [featuredBooks, setFeaturedBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadFeaturedBooks = async () => {
      setLoading(true);
      setError(null);

      try {
        // Ambil 5 buku random dari API
        const featuredBooks: Book[] = [];

        for (let i = 0; i < 5; i++) {
          try {
            const response = await fetch(
              `https://bukuacak-9bdcb4ef2605.herokuapp.com/api/v1/random_book`
            );

            if (response.ok) {
              const bookData = await response.json();
              featuredBooks.push(bookData);
            }
          } catch (error) {
            console.error("Error fetching random book:", error);
          }
        }

        console.log("🎯 Featured books:", featuredBooks);
        setFeaturedBooks(featuredBooks);
      } catch (error) {
        setError("Failed to load featured books");
        console.error("❌ Error loading featured books:", error);
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedBooks();
  }, []);

  return { featuredBooks, loading, error };
}
