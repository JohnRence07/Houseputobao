import React from 'react'

const Cardproduct = ({name, description, price, image}) => {
  return (
    <div className="card bg-card border-1 h-100 p-3 shadow-sm" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="bg-secondary border d-flex align-items-center justify-content-center" style={{ height: '200px' }}>
            <span className="text-muted text-center px-2">Photo of {name}</span>
        </div>
        <div className="card-body text-center p-0 mt-3">
            <h6 className="fw-bold text-uppercase mb-2">{name}</h6>
            <p className="card-text">{description}</p>
            <p className="card-text">Php {price}</p>
        </div>
    </div>
  )
}

export default Cardproduct