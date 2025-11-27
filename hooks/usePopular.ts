"use client";

import { useState, useEffect } from "react";
import { Book } from "../types/api";

export function usePopularBooks(limit: number = 8) {
  const [popularBooks, setPopularBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPopularBooks = async () => {
      setLoading(true);
      setError(null);

      try {
        // Untuk popular books, kita bisa gunakan random books atau books dengan rating tinggi
        // Karena API tidak memiliki endpoint popular khusus, kita gunakan random
        const popularBooks: Book[] = [];

        // Ambil beberapa random books sebagai popular books
        for (let i = 0; i < limit; i++) {
          try {
            const response = await fetch(
              `https://bukuacak-9bdcb4ef2605.herokuapp.com/api/v1/random_book`
            );

            if (response.ok) {
              const bookData = await response.json();
              // Cek duplikat
              if (!popularBooks.find((b) => b._id === bookData._id)) {
                popularBooks.push(bookData);
              }
            }
          } catch (error) {
            console.error("Error fetching popular book:", error);
          }
        }

        console.log("🔥 Popular books:", popularBooks);
        setPopularBooks(popularBooks);
      } catch (error) {
        setError("Failed to load popular books");
        console.error("❌ Error loading popular books:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPopularBooks();
  }, [limit]);

  return { popularBooks, loading, error };
}
