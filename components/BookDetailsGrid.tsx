import { Book } from "../types/api";

interface BookDetailsGridProps {
  book: Book;
}

export default function BookDetailsGrid({ book }: BookDetailsGridProps) {
  const details = [
    { label: "Publisher", value: book.publisher },
    { label: "Year", value: book.year },
    { label: "Pages", value: book.pages ? `${book.pages} pages` : null },
    { label: "Language", value: book.language },
    { label: "ISBN", value: book.isbn },
    { label: "Category", value: book.category?.name },
  ].filter((detail) => detail.value); // Hanya tampilkan yang ada value-nya

  if (details.length === 0) return null;

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
        Book Details
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {details.map((detail, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-600"
          >
            <span className="text-gray-600 dark:text-gray-400 font-medium">
              {detail.label}:
            </span>
            <span className="text-gray-900 dark:text-white">
              {detail.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
