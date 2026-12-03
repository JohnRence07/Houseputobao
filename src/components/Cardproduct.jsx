const Cardproduct = ({ item }) => {
  return (
    <div className="card h-100 border-0 shadow-sm">

      <img 
        src={item.image} 
        className="card-img-top" 
        alt={item.name} 
        style={{ height: '200px', objectFit: 'cover' }} 
      />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title fw-bold mb-1">{item.name}</h6>
        <p className="card-text text-muted small mb-3 flex-grow-1">{item.description}</p>
        
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <span className="fw-bold text-dark fs-5">{item.price}</span>
          
          <button className="btn btn-warning rounded-circle d-flex align-items-center justify-content-center" style={{ width: '35px', height: '35px' }}>
            <span className="fw-bold">+</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cardproduct;