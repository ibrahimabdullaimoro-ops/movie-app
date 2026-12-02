import { useState, useEffect } from 'react'
import MovieCard from '../components/MovieCard.jsx'

export default function Favorites() {
  const [favoriteMovies, setFavoriteMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadFavorites = async () => {
      setLoading(true)
      const savedIds = JSON.parse(localStorage.getItem('moviehub-favorites')) || []
      const movies = []
      
      for (const id of savedIds) {
        try {
          const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=984fbf332bc94b9f45c83413b28478c3`)
          const data = await res.json()
          movies.push(data)
        } catch (err) {
          console.error(err)
        }
      }
      
      setFavoriteMovies(movies)
      setLoading(false)
    }
    
    loadFavorites()
  }, [])

  const removeFromFavorites = (id) => {
    const saved = JSON.parse(localStorage.getItem('moviehub-favorites')) || []
    const updated = saved.filter(movieId => movieId !== id)
    localStorage.setItem('moviehub-favorites', JSON.stringify(updated))
    setFavoriteMovies(favoriteMovies.filter(m => m.id !== id))
  }

  if (loading) return <div className="text-center py-20 text-xl">Loading your favorites...</div>

  if (favoriteMovies.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-400 mb-4">❤️ No favorites yet</h2>
        <p className="text-gray-500">Go to the home page and add some movies!</p>
      </div>
    )
  }

  return (
    <div className="mt-8 px-4 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">❤️ Your Favorites</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {favoriteMovies.map((movie) => (
          <div key={movie.id} className="relative flex flex-col">
            <MovieCard movie={movie} onClick={() => {}} />
            <button 
              onClick={() => removeFromFavorites(movie.id)}
              className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-700 shadow-lg z-10"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
