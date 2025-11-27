"use client";

import { useGenreStats } from "../hooks/useGenreStats";

export default function GenreStats() {
  const { stats, loading, error } = useGenreStats();

  if (loading) {
    return (
      <section className="py-8 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Genre Statistics
          </h2>
          <div className="animate-pulse grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="bg-gray-200 dark:bg-gray-700 h-20 rounded-lg"
              ></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-8 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Genre Statistics
          </h2>
          <div className="text-center text-red-500 bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
            <p>Error loading genre statistics</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  if (!stats || stats.length === 0) {
    return (
      <section className="py-8 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Genre Statistics
          </h2>
          <div className="text-center text-gray-500 dark:text-gray-400 p-8">
            No genre statistics available
          </div>
        </div>
      </section>
    );
  }

  const totalBooks = stats.reduce((sum, stat) => sum + (stat.count || 0), 0);

  return (
    <section className="py-8 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
          Genre Statistics
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.slice(0, 6).map((stat, index) => {
            const percentage =
              totalBooks > 0 ? ((stat.count / totalBooks) * 100).toFixed(1) : 0;

            return (
              <div
                key={stat._id || index}
                className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                    {stat._id || `Genre ${index + 1}`}
                  </h3>
                  <span className="text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                    {percentage}%
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.count || 0}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    books
                  </span>
                </div>

                <div className="mt-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">
                Total Books Across All Genres
              </h3>
              <p className="text-blue-100">Comprehensive collection</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{totalBooks}</div>
              <div className="text-blue-100">books</div>
            </div>
          </div>
        </div>

        {stats.length > 6 && (
          <div className="mt-6 text-center">
            <p className="text-gray-500 dark:text-gray-400">
              and {stats.length - 6} more genres...
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
