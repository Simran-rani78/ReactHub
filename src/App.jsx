import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Weather from './pages/Weather'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Recipes from './pages/Recipes'
import GitHub from './pages/GitHub'
import './App.css'

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/github" element={<GitHub />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
