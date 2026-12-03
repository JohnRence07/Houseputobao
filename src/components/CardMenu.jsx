import React from 'react'

const Cardmenu = ({ item }) => {
  return (
    <div className="card h-100 p-3 shadow-sm">
        <img src={item.image} className="card-img-top" alt={item.name} />
        <div className="card-body">
            <h5 className="card-title">{item.name}</h5>
            <p className="card-text text-muted">{item.description}</p>
            <p className="card-text fw-bold">{item.price}</p>
        </div>
    </div>
  )
}

export default Cardmenu