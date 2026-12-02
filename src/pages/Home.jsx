import { useState, useEffect } from 'react'
import MovieCard from '../components/MovieCard.jsx'
import SearchBar from '../components/SearchBar.jsx'

export default function Home({ searchQuery, onSearch, onMovieClick }) {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchMovies = async () => {
    setLoading(true)
    setError(null)
    try {
      const apiKey = import.meta.env.VITE_TMDB_API_KEY
      if (!apiKey) {
        setError('TMDB API key not found. Please add VITE_TMDB_API_KEY to your .env file.')
        return
      }

      let url = `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}`
      if (searchQuery) {
        url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${searchQuery}`
      }

      const res = await fetch(url)
      const data = await res.json()
      if (data.status_code) {
        setError(data.status_message || 'API Error')
        setMovies([])
      } else {
        setMovies(data.results || [])
      }
    } catch (err) {
      console.error(err)
      setError('Failed to load movies')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMovies()
  }, [searchQuery])

  if (loading) return <div className="text-center py-20 text-xl">Loading...</div>
  if (error) return <div className="text-center py-20 text-red-400">{error}</div>

  return (
    <div className="flex flex-col items-center max-w-7xl w-full mx-auto px-4">
      <SearchBar onSearch={onSearch} />

      <h2 className="text-2xl font-bold text-gray-400 mb-4 mt-8">
        {searchQuery ? `🔍 Search Results` : `🔥 Trending This Week`}
      </h2>

      {movies.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p>No movies found. Try a different search!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onClick={onMovieClick}
            />
          ))}
        </div>
      )}
    </div>
  )
}
