import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3 sticky-top">
      <div className="container">
        
        <Link className="navbar-brand d-flex align-items-center fw-bold text-dark" to="/">
          <img 
            src="/images/hopb-logo.png" 
            alt="House of Puto Bao Logo" 
            style={{ width: '40px', height: '40px', objectFit: 'contain' }} 
            className="me-2" 
          />
          <span>House of Puto Bao</span>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto fw-semibold">
            <li className="nav-item">
              <Link className="nav-link text-dark px-3" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-dark px-3" to="/menu">Track Orders</Link> 
            </li>
            <li className="nav-item">
              <Link className="nav-link text-dark px-3" to="/locations">Store Locations</Link>
            </li>
          </ul>
          
          <div className="d-flex mt-3 mt-lg-0">
            <button className="btn text-white rounded-pill px-4 fw-bold" style={{ backgroundColor: '#5a189a' }}>
              🛒 Cart (0)
            </button>
          </div>
        </div>
        
      </div>
    </nav>
  );
}

export default Navbar;