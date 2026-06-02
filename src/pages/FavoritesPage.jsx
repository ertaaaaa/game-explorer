function FavoritesPage({ favorites, removeFavorite }) {

    if (favorites.length === 0) {
        return (
            <div style={{ padding: '20px' }}>
                <h1>Favorites</h1>
                <h3>No favorites yet ⭐</h3>
                <p>Add some games from the Games page.</p>
            </div>
        )
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1>Favorites</h1>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '15px'
                }}
            >
                {favorites.map(game => (
                    <div
                        key={game.id}
                        style={{
                            border: '1px solid #ddd',
                            borderRadius: '10px',
                            padding: '10px',
                            boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                            backgroundColor: '#fff'
                        }}
                    >
                        <h3>{game.name}</h3>

                        <button
                            onClick={() => removeFavorite(game.id)}
                            style={{
                                padding: '5px 10px',
                                cursor: 'pointer'
                            }}
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default FavoritesPage