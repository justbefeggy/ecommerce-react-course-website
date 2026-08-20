import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link 
          to="/" 
          className="text-2xl font-bold text-gray-900"
        >
          ShopHub
        </Link>

        {/* Main Navigation */}
        <div className="flex items-center gap-8">
          <Link 
            to="/" 
            className="text-gray-600 transition hover:text-black"
          >
            Home
          </Link>

          <Link 
            to="/checkout" 
            className="text-gray-600 transition hover:text-black"
          >
            Cart
          </Link>
        </div>

        {/* Authentication */}
        <div>
          <div className="flex items-center gap-3">
            <Link 
              to="/auth"
              className="rounded-lg px-4 py-2 text-gray-700 transition hover:bg-gray-100"
            >
              Login
            </Link>

            <Link 
              to="/auth"
              className="rounded-lg bg-black px-4 py-2 text-white transition hover:bg-gray-800"
            >
              Signup
            </Link>
          </div>
        </div>

      </div>
    </nav>
  )
}

export default Navbar