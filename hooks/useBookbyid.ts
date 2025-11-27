"use client";

import { useState, useEffect } from "react";
import { Book } from "../types/api";
import { bukuacakAPI } from "../lib/api";

export function useBookById(id: string) {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchBook = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!id) {
          setBook(null);
          setLoading(false);
          return;
        }

        console.log("🔄 Fetching book by ID:", id);
        const bookData = await bukuacakAPI.getBookById(id);

        if (!isMounted) return;

        console.log("✅ Book fetched successfully:", bookData.title);
        setBook(bookData);
      } catch (err) {
        if (!isMounted) return;
        console.error("❌ Error fetching book:", err);
        setError(err instanceof Error ? err.message : "Failed to fetch book");
        setBook(null);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchBook();

    return () => {
      isMounted = false;
    };
  }, [id]);

  return { book, loading, error };
}
