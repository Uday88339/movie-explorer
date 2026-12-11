import { useFavorites } from "../context/FavoritesContext"
import { Link, NavLink } from "react-router-dom"

const Navbar = () => {
  const { favorites } = useFavorites()

  return (
    <nav className="navbar navbar-dark bg-dark shadow-sm py-3">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold mb-0">
          Movie Explorer
        </Link>
        <ul className="navbar-nav flex-row gap-2 ms-auto">
          <li className="nav-item">
            <NavLink to="/" end className="nav-link px-3">
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/favorite" className="nav-link px-3">
              Favorites{" "}
              <span className="badge rounded-pill bg-primary text-dark ms-1">
                {favorites.length}
              </span>
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
