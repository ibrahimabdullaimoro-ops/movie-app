export default function MovieDetail({ movie, onClose }) {
  const saveToFavorites = () => {
    const favs = JSON.parse(localStorage.getItem('moviehub-favorites')) || []
    if (!favs.includes(movie.id)) {
      favs.push(movie.id)
      localStorage.setItem('moviehub-favorites', JSON.stringify(favs))
      alert(`✅ ${movie.title} saved to favorites!`)
    } else {
      alert(`⚠️ ${movie.title} is already in favorites!`)
    }
  }

  return (
    // FORCED INLINE STYLES FOR THE BACKGROUND OVERLAY
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.95)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px',
      overflowY: 'auto'
    }}>
      <div className="bg-gray-900 rounded-xl w-full max-w-sm relative shadow-2xl border border-gray-700 my-auto">
        <button onClick={onClose} className="absolute top-3 right-3 bg-gray-800 rounded-full w-8 h-8 flex items-center justify-center text-white hover:bg-gray-700 z-10">
          ✕
        </button>

        <div className="p-4">
          <div className="flex gap-3 items-start mb-3">
            <img
              src={movie.poster_path ? `https://image.tmdb.org/t/p/w200/${movie.poster_path}` : 'https://via.placeholder.com/200x300?text=No+Image'}
              alt={movie.title}
              className="w-24 rounded-lg shadow-lg object-cover flex-shrink-0 border border-gray-700"
            />
            <div className="flex-grow pr-6">
              <h1 className="text-xl font-bold text-white leading-tight">{movie.title}</h1>
              <div className="flex flex-wrap items-center gap-2 text-gray-400 text-xs mt-1">
                <span>{movie.release_date || 'N/A'}</span>
                <span>⭐ {movie.vote_average || 'N/A'}/10</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 mb-4">
            <button
              onClick={() => {
                const query = encodeURIComponent(movie.title)
                window.open(`https://archive.org/search?query=${query}&and%5B%5D=mediatype%3A%22movies%22`, '_blank')
              }}
              className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 font-bold text-sm"
            >
              ▶ Watch Movie
            </button>
            <button
              onClick={saveToFavorites}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-bold text-sm"
            >
              ❤️ Save
            </button>
          </div>

          <h3 className="text-sm font-semibold text-white mb-1">Overview</h3>
          <p className="text-gray-300 text-sm leading-relaxed">{movie.overview || 'No description available.'}</p>
        </div>
      </div>
    </div>
  )
}
