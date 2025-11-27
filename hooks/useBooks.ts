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
        // Ambil hanya 3 buku untuk featured
        const featuredBooks: Book[] = [];

        for (let i = 0; i < 3; i++) {
          try {
            const response = await fetch(
              `https://bukuacak-9bdcb4ef2605.herokuapp.com/api/v1/random_book`
            );

            if (response.ok) {
              const bookData = await response.json();
              // Cek duplikat
              if (!featuredBooks.find((b) => b._id === bookData._id)) {
                featuredBooks.push(bookData);
              }
            }
          } catch (error) {
            console.error("Error fetching featured book:", error);
          }
        }

        console.log("🎯 Featured books (3):", featuredBooks);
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
