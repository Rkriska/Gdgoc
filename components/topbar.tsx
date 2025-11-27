export default function TopBar() {
  return (
    <div className="bg-green-700 text-white py-2 px-4 text-sm">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-2">
          {/* Contact Info */}
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <span>📞</span>
              <span>(225) 555-0118</span>
            </span>
            <span className="flex items-center gap-1">
              <span>✉️</span>
              <span>michelle.rivera@example.com</span>
            </span>
          </div>

          {/* Promotion */}
          <div className="flex items-center gap-2">
            <span>Follow Us and get a chance to win 80% off</span>
            <span className="font-bold">Follow Us:</span>
            <div className="flex gap-2">
              {/* Social Media Icons */}
              <button className="hover:text-blue-400 transition-colors">
                <span>📘</span>
              </button>
              <button className="hover:text-pink-400 transition-colors">
                <span>📷</span>
              </button>
              <button className="hover:text-blue-300 transition-colors">
                <span>🐦</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
