import { Link } from "react-router-dom"

const ProductCard = ({product}) => {
  return (
    <div
              
              className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >

              {/* Product Image */}
              <div className="h-56 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-300 hover:scale-105"
                />
              </div>


              {/* Product Information */}
              <div className="p-5">

                <h3 className="truncate text-lg font-semibold text-gray-900">
                  {product.name}
                </h3>

                <p className="mt-2 text-xl font-bold text-gray-900">
                  ₦{product.price}
                </p>


                {/* Buttons */}
                <div className="mt-5 flex gap-3">

                  <Link
                    to={`/product/${product.id}`}
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-center text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                  >
                    View Details
                  </Link>

                  <button
                    className="flex-1 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                  >
                    Add to Cart
                  </button>

                </div>

              </div>

            </div>
  )
}

export default ProductCard
