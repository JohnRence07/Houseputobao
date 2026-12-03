import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-info text-dark-brown p-4 mt-4">
        <div className="container text-center">
            <div className="row pb-4">
                <div className="col-md-6 mb-3 mb-md-0">
                    <h5 className="fw-bold text-dark-brown mb-3">Quick Links</h5>
                    <ul className="list-unstyled">
                        <li><a href="/" className="text-dark-brown text-decoration-none">Home</a></li>
                        <li><a href="/track-orders" className="text-dark-brown text-decoration-none">Track Orders</a></li>
                        <li><a href="/privacy-policy" className="text-dark-brown text-decoration-none">Privacy policy</a></li>
                        <li><a href="/terms" className="text-dark-brown text-decoration-none">Terms of Service</a></li>
                    </ul>
                </div>
                <div className="col-md-6 mb-4">
                    <h5 className="fw-bold text-dark-brown mb-3">Contact Us</h5>
                    <p>Houseofputobao@email.com</p>
                    <div className="d-flex gap-2 mt-3">
                        <button className="btn btn-outline-dark-brown btn-pill shadow-sm">Facebook</button>
                        <button className="btn btn-outline-dark-brown btn-pill shadow-sm">Instagram</button>
                    </div>
                </div>
            </div>
            <div className="text-center py-3 border-top border-dark-brown">
                <p className="mb-0 text-dark-brown">HOUSE OF PUTO BAO • Houseofputobao@email.com • Say hello!</p>
            </div>
        </div>
    </footer>
  )
}

export default Footer