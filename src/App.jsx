import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import GamesPage from './pages/GamesPage'
import GameDetailsPage from './pages/GameDetailsPage'
import FavoritesPage from './pages/FavoritesPage'

function App() {

    // ✅ load favorites from localStorage (safe upgrade)
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem('favorites')
        return saved ? JSON.parse(saved) : []
    })

    // ✅ save favorites whenever they change
    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])

    const addFavorite = (game) => {
        setFavorites(prev => {
            if (prev.find(g => g.id === game.id)) return prev
            return [...prev, game]
        })
    }

    const removeFavorite = (id) => {
        setFavorites(prev => prev.filter(g => g.id !== id))
    }

    return (
        <>
            <Navbar favorites={favorites} />

            <Routes>
                <Route path="/" element={<HomePage />} />

                <Route
                    path="/games"
                    element={<GamesPage addFavorite={addFavorite} />}
                />

                <Route path="/games/:id" element={<GameDetailsPage />} />

                <Route
                    path="/favorites"
                    element={
                        <FavoritesPage
                            favorites={favorites}
                            removeFavorite={removeFavorite}
                        />
                    }
                />
            </Routes>
        </>
    )
}

export default App