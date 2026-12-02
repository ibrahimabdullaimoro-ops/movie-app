import { useState } from 'react'

export default function Navbar({ onSearch, onFavorites }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="flex justify-between items-center px-4 py-3 bg-gray-800 shadow-md sticky top-0 z-40">
      <div className="flex items-center space-x-4">
        <div className="flex items-center gap-2 text-xl font-bold text-white">
          <span>🎬</span>
          <span>MovieHub</span>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-white">
          ☰
        </button>
      </div>
      
      {isOpen && (
        <div className="absolute top-16 right-4 bg-gray-800 border border-gray-700 w-64 p-4 rounded-xl shadow-xl">
          <h3 className="text-white font-bold mb-3 text-center">❤️ Favorites</h3>
          <input
            type="text"
            placeholder="Search movies..."
            className="w-full p-2 rounded-md border border-gray-600 text-white bg-gray-900 focus:ring-2 focus:ring-blue-500"
            onChange={(e) => onSearch(e.target.value)}
          />
          <button
            onClick={onFavorites}
            className="mt-3 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 font-semibold"
          >
            View Your Favorites
          </button>
        </div>
      )}
    </nav>
  )
}
