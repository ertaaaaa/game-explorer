import { useEffect, useState, useRef, useMemo, useCallback } from 'react'
import { Link } from 'react-router-dom'

function GamesPage({ addFavorite }) {
    const [games, setGames] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')

    const searchRef = useRef(null)

    useEffect(() => {
        fetch('https://api.sampleapis.com/switch/games')
            .then(res => res.json())
            .then(data => {
                setGames(data)
                setLoading(false)
            })
            .catch(err => {
                console.error(err)
                setLoading(false)
            })
    }, [])

    const handleFavorite = useCallback((game) => {
        if (addFavorite) addFavorite(game)
    }, [addFavorite])

    const filteredGames = useMemo(() => {
        return games
            .filter(game =>
                game.name.toLowerCase().includes(search.toLowerCase())
            )
            .slice(0, 20)
    }, [games, search])

    if (loading) return <h2>Loading...</h2>

    return (
        <div style={{ padding: '20px' }}>
            <h1>Games</h1>

            <div style={{ marginBottom: '15px' }}>
                <input
                    ref={searchRef}
                    type="text"
                    placeholder="Search games..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        padding: '8px',
                        width: '250px'
                    }}
                />

                <button
                    onClick={() => searchRef.current.focus()}
                    style={{
                        marginLeft: '10px',
                        padding: '8px'
                    }}
                >
                    Focus Search
                </button>
            </div>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '15px'
                }}
            >
                {filteredGames.length === 0 ? (
                    <p>No games found.</p>
                ) : (
                    filteredGames.map(game => (
                        <div
                            key={game.id}
                            style={{
                                border: '1px solid #ddd',
                                padding: '10px',
                                borderRadius: '10px',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                                backgroundColor: '#fff'
                            }}
                        >
                            <h3>{game.name}</h3>

                            <Link to={`/games/${game.id}`}>
                                View Details
                            </Link>

                            <br /><br />

                            <button
                                onClick={() => handleFavorite(game)}
                                style={{
                                    padding: '5px 10px',
                                    cursor: 'pointer'
                                }}
                            >
                                ⭐ Add Favorite
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default GamesPage