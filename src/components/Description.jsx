const Description = () => {
  return (
    <div 
      className="position-relative d-flex align-items-center justify-content-center text-center text-white"
      style={{
        backgroundImage: "url('/images/gettyimages-2110749764-640x640.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '80vh'
      }}
    >
      <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>
      <div className="container position-relative z-1 py-5 mt-5">
        <p className="text-warning fw-bold tracking-wide mb-3">HOUSE OF PUTO BAO • PHILIPPINES</p>
        <h1 className="display-3 fw-bold mb-4">Freshly Made Puto Bao and<br/>Kakanin, Delivered Fast</h1>
        <p className="lead mb-5">Order from your nearest branch in Pasig, Cubao, or Paranaque.</p>
        <div className="d-flex justify-content-center gap-3 mb-5">
          <button className="btn btn-warning btn-lg px-4 fw-bold text-dark">Start Order</button>
          <button className="btn btn-outline-light btn-lg px-4">View Bestsellers</button>
        </div>
        <div className="row justify-content-center mt-5 g-3">
          <div className="col-6 col-md-2"><div className="bg-dark bg-opacity-75 border border-secondary p-3 rounded"><h4 className="text-warning fw-bold mb-0">3</h4><small className="text-uppercase">Active Branches</small></div></div>
          <div className="col-6 col-md-2"><div className="bg-dark bg-opacity-75 border border-secondary p-3 rounded"><h4 className="text-warning fw-bold mb-0">30+</h4><small className="text-uppercase">Products</small></div></div>
          <div className="col-6 col-md-2"><div className="bg-dark bg-opacity-75 border border-secondary p-3 rounded"><h4 className="text-warning fw-bold mb-0">10AM-8PM</h4><small className="text-uppercase">Order Hours</small></div></div>
          <div className="col-6 col-md-2"><div className="bg-dark bg-opacity-75 border border-secondary p-3 rounded"><h4 className="text-warning fw-bold mb-0">PAYMONGO</h4><small className="text-uppercase">Secure Payment</small></div></div>
        </div>
      </div>
    </div>
  )
}
export default Description;