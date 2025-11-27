import { Book } from "../types/api";

interface BookCoverProps {
  book: Book;
  currentIndex: number;
  totalBooks: number;
}

export default function BookCover({
  book,
  currentIndex,
  totalBooks,
}: BookCoverProps) {
  const { cover_image, title } = book;

  return (
    <div className="lg:w-2/5 flex justify-center relative">
      <div className="relative">
        {/* Reserved space untuk gambar */}
        <div className="w-80 h-96 bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden">
          {cover_image ? (
            <img
              src={cover_image}
              alt={title}
              width={320}
              height={384}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-gray-500 dark:text-gray-400">No Cover</span>
            </div>
          )}
        </div>

        {/* Badges - position absolute tidak affect layout */}
        <div className="absolute -top-2 -left-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Featured
        </div>
        <div className="absolute -bottom-2 -right-2 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
          {currentIndex + 1} / {totalBooks}
        </div>
      </div>
    </div>
  );
}
