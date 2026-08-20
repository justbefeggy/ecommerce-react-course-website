import { Link } from "react-router-dom";
import { getProducts } from "../Data/Product";
import ProductCard from "../assets/Component/ProductCard";

const Home = () => {
  const products = getProducts();

  return (
    <div className="space-y-12">

      {/* Hero Section */}
      <section className="rounded-2xl bg-linear-to-br from-gray-900 via-gray-800 to-gray-700 px-8 py-16 text-center text-white shadow-2xl">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Welcome to ShopHub
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
          Discover amazing products at great prices
        </p>

        <Link
          to="#products"
          className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-gray-900 transition hover:bg-gray-100"
        >
          Shop Now
        </Link>
      </section>


      {/* Products Section */}
      <section id="products">

        {/* Section Heading */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900">
            Our Products
          </h2>

          <p className="mt-1 text-gray-500">
            Browse our collection of amazing products
          </p>
        </div>


        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {products.map((product) => (

            <ProductCard product={product} key={product.id} />
          ))}

        </div>
      </section>

    </div>
  );
};

export default Home;