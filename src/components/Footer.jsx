import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-top py-5 mt-auto">
      <div className="container">
        <div className="row">
          

          <div className="col-md-4 mb-4">
            <Link className="navbar-brand d-flex align-items-center fw-bold text-dark mb-3" to="/">
              {/* If you have your logo back, you can add the img tag here again */}
              <span>House of Puto Bao</span>
            </Link>
            <p className="text-muted small">
              Freshly made puto bao and kakanin delivered from our nearest branches in Metro Manila.
            </p>
          </div>


          <div className="col-md-4 mb-4">
            <h6 className="fw-bold text-uppercase text-muted mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-decoration-none text-secondary">Home</Link></li>
              <li className="mb-2"><Link to="/menu" className="text-decoration-none text-secondary">Track Orders</Link></li>
              <li className="mb-2"><Link to="/locations" className="text-decoration-none text-secondary">Store Locations</Link></li>
              <li className="mb-2"><Link to="/privacy" className="text-decoration-none text-secondary">Privacy Policy</Link></li>
              <li className="mb-2"><Link to="/terms" className="text-decoration-none text-secondary">Terms of Service</Link></li>
            </ul>
          </div>

          <div className="col-md-4 mb-4">
            <h6 className="fw-bold text-uppercase text-muted mb-3">Contact Us</h6>
            <p className="text-secondary mb-1">houseofputobao@gmail.com</p>
            <p className="text-secondary mb-4">Open daily, 8:00 AM - 10:00 PM</p>
            
            <p className="fw-bold text-muted small mb-2">Follow Us</p>
            <div className="d-flex gap-2">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

        </div>

        <div className="border-top pt-4 mt-4 d-flex justify-content-between text-muted small">
          <span>© 2024 House of Puto Bao. All rights reserved.</span>
          <span>Privacy Policy • Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;