import { Link, useLocation } from 'react-router-dom'

function Navbar({ favorites }) {
    const location = useLocation()

    const linkStyle = (path) => ({
        marginRight: '12px',
        textDecoration: 'none',
        color: location.pathname === path ? '#6C63FF' : '#333',
        fontWeight: location.pathname === path ? 'bold' : 'normal'
    })

    return (
        <nav style={{
            padding: '15px',
            borderBottom: '1px solid #ccc',
            display: 'flex',
            gap: '10px',
            alignItems: 'center'
        }}>
            <Link to="/" style={linkStyle('/')}>Home</Link>

            <Link to="/games" style={linkStyle('/games')}>Games</Link>

            <Link to="/favorites" style={linkStyle('/favorites')}>
                Favorites {favorites.length > 0 && `(${favorites.length})`}
            </Link>
        </nav>
    )
}

export default Navbar