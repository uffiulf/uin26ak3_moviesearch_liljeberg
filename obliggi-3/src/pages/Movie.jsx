import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"

export default function Movie() {
    const { movie } = useParams()
    const [movieDetails, setMovieDetails] = useState(null)
    const [imageError, setImageError] = useState(false)
    const apiKey = import.meta.env.VITE_API_KEY

    useEffect(() => {
        const getMovieDetails = async () => {
            try {
                const response = await fetch(`https://www.omdbapi.com/?t=${movie}&apikey=${apiKey}`)
                const data = await response.json()
                setMovieDetails(data)
            } catch (err) {
                console.error("Klarte ikke hente filmdetaljer:", err)
            }
        }

        getMovieDetails()
    }, [movie, apiKey])

    if (!movieDetails) {
        return <main><p>Laster filminformasjon...</p></main>
    }

    return (
        <main>
            <nav>
                <Link to="/">⬅ Tilbake til søk</Link>
            </nav>

            <article>
                <header>
                    <h1>{movieDetails.Title}</h1>
                    <p><i>{movieDetails.Genre}</i> | Released: {movieDetails.Released}</p>
                </header>

                <section>
                    <figure>
                        {movieDetails.Poster === "N/A" || imageError ? (
                            <figcaption>Plakat mangler for denne filmen</figcaption>
                        ) : (
                            <img 
                                src={movieDetails.Poster} 
                                alt={`Plakat for ${movieDetails.Title}`} 
                                onError={() => setImageError(true)}
                            />
                        )}
                    </figure>
                </section>

                <section aria-label="Handling">
                    <h2>Handling</h2>
                    <p>{movieDetails.Plot !== "N/A" ? movieDetails.Plot : "Ingen beskrivelse tilgjengelig."}</p>
                </section>

                <aside aria-label="Fakta om filmen">
                    <h2>Fakta</h2>
                    <ul>
                        <li><strong>Regissør:</strong> {movieDetails.Director}</li>
                        <li><strong>Skuespillere:</strong> {movieDetails.Actors}</li>
                        <li><strong>IMDb Rating:</strong> ⭐ {movieDetails.imdbRating} / 10</li>
                        <li><strong>Priser:</strong> 🏆 {movieDetails.Awards}</li>
                    </ul>
                </aside>
            </article>
        </main>
    )
}