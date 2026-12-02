import Navbar from './components/Navbar'
import {Routes, Route} from 'react-router-dom'

const Home = () => <h1 className="text-center mt-3">Welcome to House Putobao</h1>
const About = () => <h1 className="text-center mt-3">About House Putobao</h1>
const Locations = () => <h1 className="text-center mt-3">Locations of House Putobao</h1>


function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/locations" element={<Locations />} />
        </Routes>
      </div>
    </>
  )
}

export default App