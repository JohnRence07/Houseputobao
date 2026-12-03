import React from 'react'

const Description = () => {
  return (
    <div className="bg-purple text-white p-4">
        <div className="container py-5">
            <h1 className="fw-bold mb-4 text-dark-brown">
                Delicious and freshly made Puto Bao, delivered quickly
            </h1>
            <div className="d-flex justify-content-center gap-3">
                <button className="btn btn-light btn-pill shadow-sm">Order Now</button>
                <button className="btn btn-outline-light btn-pill shadow-sm">Best Sellers</button>
            </div>
        </div>
    </div>
  )
}

export default Description