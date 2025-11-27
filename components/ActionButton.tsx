// components/ui/IconButton.tsx
interface IconButtonProps {
  icon: React.ReactNode;
  onClick?: () => void;
  tooltip?: string;
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function IconButton({
  icon,
  onClick,
  tooltip,
  variant = "outline",
  size = "md",
  className = "",
}: IconButtonProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  const variantClasses = {
    default: "bg-blue-600 hover:bg-blue-700 text-white border-transparent",
    outline:
      "border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700",
    ghost:
      "border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800",
  };

  return (
    <div className="relative group">
      <button
        onClick={onClick}
        className={`
          flex items-center justify-center rounded-full transition-all duration-300
          ${sizeClasses[size]}
          ${variantClasses[variant]}
          ${className}
        `}
      >
        {icon}
      </button>

      {tooltip && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          {tooltip}
        </div>
      )}
    </div>
  );
}
