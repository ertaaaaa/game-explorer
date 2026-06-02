import { useParams } from 'react-router-dom'

function GameDetailsPage() {
    const { id } = useParams()

    return (
        <div style={{ padding: '20px' }}>
            <h1>Game Details</h1>

            <p>
                Game ID: <strong>{id}</strong>
            </p>

        </div>
    )
}

export default GameDetailsPage