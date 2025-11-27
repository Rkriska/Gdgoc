// Tambahkan prop untuk current path
interface PathIndicatorProps {
  currentPath?: string;
}

export default function PathIndicator({ currentPath }: PathIndicatorProps) {
  return (
    <div className="bg-gray-50 dark:bg-gray-800 py-2">
      <div className="container mx-auto px-4">
        <nav className="text-sm text-gray-600 dark:text-gray-400">
          Home {currentPath && ` / ${currentPath}`}
        </nav>
      </div>
    </div>
  );
}
