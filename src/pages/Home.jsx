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
      let url = 'https://api.themoviedb.org/3/discover/movie?api_key=984fbf332bc94b9f45c83413b28478c3&language=en-US&sort_by=popularity.desc&page=1'
      if (searchQuery) {
        url = `https://api.themoviedb.org/3/search/movie?api_key=984fbf332bc94b9f45c83413b28478c3&query=${searchQuery}`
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
        {searchQuery ? `🔍 Search Results` : `🔥 Popular Movies`}
      </h2>

      {movies.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p>No movies found. Try a different search!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-4">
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
