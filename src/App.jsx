import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Checkout from './pages/Checkout'
import Navbar from './assets/Component/Navbar'

function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-200/50 via-white to-indigo-300">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/checkout" element={<Checkout />} />
          {/* <Route path="/product/:id" element={<ProductDetails />} /> */}
        </Routes>
      </main>
    </div>
  )
}

export default App
