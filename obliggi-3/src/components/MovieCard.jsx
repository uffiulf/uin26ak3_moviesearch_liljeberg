import { useState } from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }){
    const [imageError, setImageError] = useState(false);

    return(
        <li>
            <article>
                <header>
                    <h3>
                        <Link to={`/${movie.Title}`}>{movie.Title}</Link>
                    </h3>
                    <p>Utgivelsesår: <time>{movie.Year}</time></p>
                </header>
                
                <figure>
                    {movie.Poster === "N/A" || imageError ? (
                        <figcaption>Bilde mangler for {movie.Title}</figcaption>
                    ) : (
                        <img 
                            src={movie.Poster} 
                            alt={`Plakat for filmen ${movie.Title}`} 
                            onError={() => setImageError(true)}
                        />
                    )}
                </figure>
            </article>
        </li>
    )
}