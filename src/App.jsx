import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Favorites from './pages/Favorites.jsx'
import MovieDetail from './components/MovieDetail.jsx'

export default function App() {
  const [view, setView] = useState('home')
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar
        onSearch={setSearchQuery}
        onFavorites={() => setView('favorites')}
      />
      <main className="px-4 py-8 max-w-7xl mx-auto">
        {view === 'favorites' ? (
          <>
            <button onClick={() => setView('home')} className="mb-6 text-gray-400 hover:text-white">← Back to Home</button>
            <Favorites />
          </>
        ) : (
          <Home
            searchQuery={searchQuery}
            onSearch={setSearchQuery}
            onMovieClick={setSelectedMovie}
          />
        )}
      </main>

      {selectedMovie && (
        <MovieDetail
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  )
}
