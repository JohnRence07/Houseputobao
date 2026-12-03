import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Description from './components/Description';
import Cardproduct from './components/Cardproduct';
import Footer from './components/Footer';
import { hopdata } from './Putoproducts/hopbData';
import StoreCard from './components/CardStore'; 

const storeData = [
  { id: 1, name: "House of Puto Bao Pasig", address: "3A Santa Elvira, Kapitolyo, Pasig City", hours: "8:00 AM - 10:00 PM", contact: "09189194672", mapImg: "https://via.placeholder.com/400x200?text=Map+of+Pasig" },
  { id: 2, name: "House of Puto Bao Cubao", address: "Unit 5, Clean Fuel 599 EDSA, Cubao, Quezon City", hours: "8:00 AM - 10:00 PM", contact: "09681701230", mapImg: "https://via.placeholder.com/400x200?text=Map+of+Cubao" },
  { id: 3, name: "House of Puto Bao Paranaque", address: "Unit G-108, Alexcy Building, 51 President's Ave., Paranaque", hours: "8:00 AM - 10:00 PM", contact: "09517436900", mapImg: "https://via.placeholder.com/400x200?text=Map+of+Paranaque" }
];

const Home = () => (
  <div className="pb-5">
    <Description />
    <div className="container py-5">
      <div className="bg-light d-inline-block px-3 py-1 mb-4 border fw-bold">Featuring ✨</div>
      <div className="row mb-5">
        {hopdata.map((item) => (
          <div className="col-md-4 mb-4" key={item.id}>
            <Cardproduct item={item} price={item.price} />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const filteredData = activeCategory === 'All' ? hopdata : hopdata.filter(item => item.category === activeCategory);

  return (
    <div className="container mt-5 mb-5 bg-light p-4 rounded shadow-sm">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4 gap-3">
        <div className="d-flex gap-2 flex-wrap">
          <button onClick={() => setActiveCategory('All')} className={`btn rounded-pill px-4 ${activeCategory === 'All' ? 'btn-primary text-white' : 'btn-outline-secondary bg-white'}`}>All</button>
          <button onClick={() => setActiveCategory('Puto Bao')} className={`btn rounded-pill px-4 ${activeCategory === 'Puto Bao' ? 'btn-primary text-white' : 'btn-outline-secondary bg-white'}`}>Puto Bao</button>
          <button onClick={() => setActiveCategory('Kakanin')} className={`btn rounded-pill px-4 ${activeCategory === 'Kakanin' ? 'btn-primary text-white' : 'btn-outline-secondary bg-white'}`}>Kakanin</button>
          <button onClick={() => setActiveCategory('Bilao')} className={`btn rounded-pill px-4 ${activeCategory === 'Bilao' ? 'btn-primary text-white' : 'btn-outline-secondary bg-white'}`}>Bilao</button>
          <button onClick={() => setActiveCategory('Tampipi')} className={`btn rounded-pill px-4 ${activeCategory === 'Tampipi' ? 'btn-primary text-white' : 'btn-outline-secondary bg-white'}`}>Tampipi</button>
          <button onClick={() => setActiveCategory('Other')} className={`btn rounded-pill px-4 ${activeCategory === 'Other' ? 'btn-primary text-white' : 'btn-outline-secondary bg-white'}`}>Other</button>
        </div>
        <select className="form-select w-auto border-secondary">
          <option>Best Seller</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>
      <div className="row g-4">
        {filteredData.map((item) => (
          <div className="col-12 col-md-6 col-lg-3" key={item.id}>
            <Cardproduct item={item} />
          </div>
        ))}
      </div>
    </div>
  );
};

const About = () => <h1 className="text-center mt-5">About Page</h1>;

const Locations = () => (
  <div className="container mt-5 mb-5 bg-light p-4 rounded shadow-sm">
    <div className="mb-4">
      <a href="/" className="text-decoration-none text-secondary">← Back</a>
    </div>
    <h3 className="text-center fw-bold mb-5">Store Locations</h3>
    <div className="row g-4">
      {storeData.map((store) => (
        <div className="col-12 col-md-4" key={store.id}>
          <StoreCard name={store.name} address={store.address} hours={store.hours} contact={store.contact} mapImg={store.mapImg} />
        </div>
      ))}
    </div>
  </div>
);

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/locations" element={<Locations />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
export default App;