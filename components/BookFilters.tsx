"use client";

import { useState, useEffect } from "react";
import { ApiFilters } from "../types/api";
import { useGenreStats } from "../hooks/useGenreStats";

interface BookFiltersProps {
  onFiltersChange: (filters: ApiFilters) => void;
  initialFilters?: ApiFilters;
}

export default function BookFilters({
  onFiltersChange,
  initialFilters = {},
}: BookFiltersProps) {
  const { stats: genres } = useGenreStats();
  const [filters, setFilters] = useState<ApiFilters>(initialFilters);

  useEffect(() => {
    setFilters(initialFilters);
  }, [initialFilters]);

  const handleFilterChange = (key: keyof ApiFilters, value: string) => {
    const newFilters = { ...filters, [key]: value || undefined };

    // Clean undefined values
    Object.keys(newFilters).forEach((k) => {
      if (newFilters[k as keyof ApiFilters] === undefined) {
        delete newFilters[k as keyof ApiFilters];
      }
    });

    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    const cleared = {};
    setFilters(cleared);
    onFiltersChange(cleared);
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);
  const hasFilters = Object.keys(filters).length > 0;

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white";

  return (
    <section className="py-6 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
          Filter Buku
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <input
            type="text"
            placeholder="Cari judul atau penulis..."
            value={filters.keyword || ""}
            onChange={(e) => handleFilterChange("keyword", e.target.value)}
            className={inputClass}
          />

          {/* Genre */}
          <select
            value={filters.genre || ""}
            onChange={(e) => handleFilterChange("genre", e.target.value)}
            className={inputClass}
          >
            <option value="">Semua Genre</option>
            {genres.slice(0, 20).map((genre) => (
              <option key={genre._id} value={genre._id}>
                {genre._id}
              </option>
            ))}
          </select>

          {/* Year */}
          <select
            value={filters.year || ""}
            onChange={(e) => handleFilterChange("year", e.target.value)}
            className={inputClass}
          >
            <option value="">Semua Tahun</option>
            {years.map((year) => (
              <option key={year} value={year.toString()}>
                {year}
              </option>
            ))}
          </select>

          {/* Clear */}
          <button
            onClick={clearFilters}
            disabled={!hasFilters}
            className="w-full px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Hapus Filter
          </button>
        </div>

        {/* Active Filters */}
        {hasFilters && (
          <div className="mt-4 flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Filter aktif:
            </span>
            {Object.entries(filters).map(([key, value]) => (
              <span
                key={key}
                className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded"
              >
                {key}: {value}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
