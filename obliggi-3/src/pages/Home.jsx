import { useEffect, useState } from "react"
import History from "../components/History"
import MovieList from "../components/MovieList"

export default function Home(){
    const [search, setSearch] = useState("")
    const [movies, setMovies] = useState([])
    const [history, setHistory] = useState([])
    const [focused, setFocused] = useState(false)

    const apiKey = import.meta.env.VITE_API_KEY

    useEffect(() => {
        getMovies("James Bond")
    }, [])

    const getMovies = async (query) => {
        try {
            const response = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${apiKey}`)
            const data = await response.json()
            
            if (data.Search) {
                setMovies(data.Search)
            }
        } catch (err) {
            console.error("Feil ved henting av filmer:", err)
        }
    }

    const handleChange = (e) => {
        setSearch(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        
        if (search.length >= 3) {
            getMovies(search)
            setHistory((prev) => [...prev, search])
            e.target.reset()
        } else {
            alert("Vennligst skriv inn minst 3 tegn for å søke!")
        }
    }

    return (
        <main>
            <header>
                <h1>Filmsøk</h1>
            </header>

            <section aria-label="Søkefelt">
                <form onSubmit={handleSubmit}>
                    <label htmlFor="movie-search">Søk etter film:</label>
                    <br />
                    <input 
                        id="movie-search"
                        type="search" 
                        placeholder="f.eks. Harry Potter" 
                        onChange={handleChange} 
                        onFocus={() => setFocused(true)}
                    />
                    <br />
                    
                    {focused && history.length > 0 ? (
                        <>
                            <History history={history} setSearch={setSearch} />
                            <br />
                        </>
                    ) : null}
                    
                    <button type="submit">Søk</button>
                </form>
            </section>

            <MovieList movies={movies} />
        </main>
    )
}