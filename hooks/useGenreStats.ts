"use client";

import { useState, useEffect } from "react";
import { GenreStats } from "../types/api";
import { bukuacakAPI } from "../lib/api";

export function useGenreStats() {
  const [stats, setStats] = useState<GenreStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);

        console.log("🔄 Fetching genre statistics...");
        const statsData = await bukuacakAPI.getGenreStats();

        if (!isMounted) return;

        console.log("✅ Genre stats fetched:", statsData.length, "genres");
        setStats(statsData);
      } catch (err) {
        if (!isMounted) return;

        console.error("❌ Error fetching genre stats:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Failed to fetch genre statistics"
        );
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchStats();

    return () => {
      isMounted = false;
    };
  }, []);

  return { stats, loading, error };
}
