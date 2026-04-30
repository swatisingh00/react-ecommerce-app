import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { fetchProductById } from "../Services/api";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchProductById(id).then(setProduct);
  }, [id]);

  if (!product) return <p>Loading...</p>; 

  return (
    <>
      <div className="w-120 p-4">
        <div className="border p-4 rounded-lg shadow ">
          <img src={product.image} className="h-60 mx-auto" />
          <h1 className="text-xl font-bold">{product.title}</h1>
          <p>{product.description}</p>
          <p className="text-lg font-bold">₹ {product.price}</p>

          <button
            onClick={() => addToCart(product)}
            className="bg-red-800 text-white px-4 py-2 mt-3 hover:font-semibold rounded-lg cursor-pointer"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </>
  );
}
