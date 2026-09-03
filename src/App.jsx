import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Checkout from './pages/Checkout'
import Navbar from './assets/Component/Navbar'
import Test from './pages/Test'
import ProductDetails from './pages/ProductDetails'

function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-blue-950">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/test" element={<Test />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
