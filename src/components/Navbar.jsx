const Navbar = () => {
  return (
    <nav className="navbar bg-1 fg-2">
      <div className="container-fluid">
        <li><a href="/" className="navbar-brand">Movie Explorer</a></li>
        <li className="nav-item">
          <a className="nav-link" href="/">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="/favorite">Favorites Movies</a>
        </li>
        {/* <form className="d-flex" role="search">
          <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
          <button className="btn-outline theme-success" type="submit">Search</button>
        </form> */}
      </div>
    </nav>
  )
}

export default Navbar