interface NavigationDotsProps {
  totalItems: number;
  currentIndex: number;
  onDotClick: (index: number) => void;
}

export default function NavigationDots({
  totalItems,
  currentIndex,
  onDotClick,
}: NavigationDotsProps) {
  if (totalItems <= 1) return null;

  return (
    <div className="flex justify-center gap-2">
      {Array.from({ length: totalItems }).map((_, index) => (
        <button
          key={index}
          onClick={() => onDotClick(index)}
          className={`w-3 h-3 rounded-full transition-colors ${
            index === currentIndex
              ? "bg-blue-600"
              : "bg-gray-300 dark:bg-gray-600"
          }`}
        />
      ))}
    </div>
  );
}
