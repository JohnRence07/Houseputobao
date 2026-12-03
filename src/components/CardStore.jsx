const StoreCard = ({ name, address, hours, contact, mapImg }) => {
  return (
    <div className="card h-100 shadow-sm border-0 rounded-3 p-3">
      <h5 className="fw-bold mb-3">{name}</h5>
      <p className="text-muted small mb-1">{address}</p>
      <p className="small mb-1">{hours}</p>
      <p className="small mb-3">Contact: {contact}</p>
      <img src={mapImg} className="img-fluid rounded mb-3" alt={`Map of ${name}`} style={{ height: '150px', objectFit: 'cover' }} />
      <button className="btn btn-outline-secondary w-100 rounded-pill mt-auto">Directions</button>
    </div>
  );
};
export default StoreCard;