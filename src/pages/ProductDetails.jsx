import { useParams } from "react-router-dom"
import { getProducts } from "../Data/Product";

const ProductDetails = () => {

    const {id } = useParams();

    const products = getProducts();

    const product = products.find(
        (product) => product.id === Number(id)
    );
  return (
    <div className="text-white">
      <h1>{product.name}</h1>
      <p>₦{product.price}</p>
      <img src={product.image} alt={product.name} />
    </div>
  )
}

export default ProductDetails
