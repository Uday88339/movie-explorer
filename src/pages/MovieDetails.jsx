import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { useFavorites } from "../context/FavoritesContext"



const MovieDetails = () => {

  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const { favorites, addFavorite, removeFavorite } = useFavorites()
  useEffect(() => {
    const fetchMovie = async () => {
      const res = await fetch(`https://omdbapi.com/?apikey=86434f8f&i=${id}`)

      const data = await res.json()
      console.log(data)
      setMovie(data);
    }
    fetchMovie()
  }, [id])


  if (!movie) return <p>Loading...</p>



  const isFavorite = favorites.some((m) => m.imdbID === movie.imdbID)


  return (
    <div className="container mt-4">
      <Link className="btn-outline theme-primary" to="/">← Back</Link>
      <div className="row mt-3">
        <div className="col-md-4">
          {movie.Poster !== "N/A" && (
            <img src={movie.Poster} alt={movie.Title} className="img-fluid" />
          )}
        </div>

        <div className="col-md-8">
          <h2>{movie.Title} ({movie.Year})</h2>
          <p>{movie.Genre} · {movie.Runtime}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>IMDb:</strong> {movie.imdbRating}</p>
        </div>
        <h2>
          {isFavorite ? (
            <button className="btn-outline theme-danger" onClick={() => removeFavorite(movie.imdbID)}>Remove from favorites</button>
          ) : (
            <button className="btn-outline theme-success" onClick={() => addFavorite(movie)}>♡ Add to favorites</button>
          )}
        </h2>
      </div>
    </div >
  )
}

export default MovieDetails
