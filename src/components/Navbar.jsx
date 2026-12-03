import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: '#4e099c' }}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <span className="fw-bold text-dark-brown">Logo</span>
          HOUSE OF PUTO BAO • PHILIPPINES
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto fw-bold">
            <li className="nav-item">
              <Link className="nav-link text-primary text-decoration-underline" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-primary text-decoration-underline" to="/about">Menu</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-primary text-decoration-underline" to="/locations">Store Locations</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar