import Navbar from './components/Navbar'
import {Routes, Route} from 'react-router-dom'
import Description from './components/Description'
import Cardproduct from './components/Cardproduct'
import Footer from './components/Footer'


const hopdata = [
  { id: 1, name: 'Puto Bao in Bilao 30pc', description: 'Fluffy and delicious', price: 'Php 660', image: 'product1.jpg' },
  { id: 2, name: 'Puto Bao in Bilao 50pc', description: 'Perfect for sharing', price: 'Php 1,050', image: 'product2.jpg' },
  { id: 3, name: 'Puto Bao in Tampipi 15pc', description: 'Sweet and tender', price: 'Php 430', image: 'product3.jpg' }
]

const Home = () => (
  <>
    <Description />
    <div className="container py-5">
      <div className="bglight d-inline-block px-3 py-1 mb-4 border">Featured by</div>
      <div className="row mb-5">
        {hopdata.map((item) => (
          <div className="col-md-4 mb-4" key={item.id}>
            <Cardproduct item={item} price={item.price} />
          </div>
        ))}
      </div>
    </div>
  </>
)

const Menu = () => (
  <div className="container mt-5">
    <select className="form-select mb-4 border-0 bg-light">
      <option>All</option>
      <option>Best Sellers</option>
      <option>Puto Bao</option>
      <option>Kakanin</option>
      <option>Bilao</option>
      <option>Tatampi</option>
      <option>Other</option>
    </select>
    <div className="row mb-5">
      {hopdata.map((item) => (
        <div className="col-md-4 mb-4" key={item.id}>
          <Cardproduct item={item} price={item.price} />
        </div>
      ))}
    </div>
  </div>
)

const About = () => <h1 className="text-center mt-5">About Page</h1>;
const Locations = () => <h1 className="text-center mt-5">Store Locations Page</h1>;



function App() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-purple">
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

export default App