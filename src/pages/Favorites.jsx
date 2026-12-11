import { Link } from "react-router-dom"
import { useFavorites } from "../context/FavoritesContext"

const Favorites = () => {
  const {favorites, removeFavorite} = useFavorites()
    if(favorites.length === 0){
      return <p className="text-center mt-5">No Favorites list yet</p>
    }
  return (
     <div className="container mt-4">
      <h2 className="mb-4">My Favorites</h2>

      <div className="row g-3">
        {favorites.map((movie) => (
          <div className="col-3 col-md-3" key={movie.imdbID}>
            <div className="card h-100">
              {movie.Poster !== "N/A" && (
                <img
                  src={movie.Poster}
                  className="card-img-top"
                  alt={movie.Title}
                  style={{ height: "300px", objectFit: "cover" }}
                />
              )}
              <div className="card-body">
                <h6>{movie.Title}</h6>
                <p className="text-muted">{movie.Year}</p>
                <Link to={`/movie/${movie.imdbID}`} className="btn btn-sm btn-outline-primary me-2">
                  Details
                </Link>
                <button className="btn btn-sm btn-danger" onClick={() => removeFavorite(movie.imdbID)}>
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Favorites
