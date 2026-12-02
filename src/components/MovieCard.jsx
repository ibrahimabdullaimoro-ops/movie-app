export default function MovieCard({ movie, onClick }) {
  return (
    <div 
      onClick={() => onClick(movie)}
      className="border border-gray-700 rounded shadow hover:shadow-lg transition-shadow cursor-pointer flex flex-col w-full max-w-sm mx-auto"
    >
      <img 
        src={movie.poster_path ? `https://image.tmdb.org/t/p/w200/${movie.poster_path}` : 'https://via.placeholder.com/200x300?text=No+Image'} 
        alt={movie.title} 
        className="w-full h-40 object-cover rounded-t-lg"
      />
      <div className="p-2">
        <h3 className="text-sm font-semibold line-clamp-1">{movie.title}</h3>
        <p className="text-xs text-gray-400">{movie.release_date || 'N/A'}</p>
      </div>
    </div>
  )
}
