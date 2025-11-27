"use client";

import { useState, useEffect } from "react";
import { Book } from "../types/api";

export function useNewArrivals(limit: number = 8) {
  const [newArrivals, setNewArrivals] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadNewArrivals = async () => {
      setLoading(true);
      setError(null);

      try {
        // Ambil buku dengan sort by newest dari API
        const response = await fetch(
          `https://bukuacak-9bdcb4ef2605.herokuapp.com/api/v1/book?sort=newest&limit=${limit}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch new arrivals");
        }

        const data = await response.json();
        const books = data.books || data;

        if (!Array.isArray(books) || books.length === 0) {
          throw new Error("No new arrivals available");
        }

        console.log("🆕 New arrivals from API:", books.slice(0, 2));
        setNewArrivals(books);
      } catch (error) {
        setError("Failed to load new arrivals");
        console.error("❌ Error loading new arrivals:", error);
      } finally {
        setLoading(false);
      }
    };

    loadNewArrivals();
  }, [limit]);

  return { newArrivals, loading, error };
}
