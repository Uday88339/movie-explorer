import { useFavorites } from "../context/FavoritesContext"
import { Link } from "react-router-dom"


const Navbar = () => {
const { favorites } = useFavorites()
  return (
    <nav className="navbar bg-1 fg-2">
      <div className="container-fluid">
        <li><Link to="/" className="navbar-brand">Movie Explorer</Link></li>
        <li className="nav-item">
          <Link className="nav-link" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/favorite">Favorites ({favorites.
          length})</Link>
        </li>
      </div>
    </nav>
  )
}

export default Navbar
