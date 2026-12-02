export default function SearchBar({ onSearch }) {
  return (
    <div className="w-full max-w-md mb-6">
      <input 
        type="text" 
        placeholder="Search for movies..." 
        className="w-full px-4 py-3 rounded-xl border border-gray-600 text-white bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg"
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  )
}
