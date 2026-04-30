import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
   <>
    <div className="border p-3 rounded-lg shadow hover:scale-105 transition">
      <img src={product.image} className="h-40 mx-auto" />
      <h2 className="text-sm mt-2">{product.title}</h2>
      <p className="font-bold">₹ {product.price}</p>
      <Link to={`/product/${product.id}`}>
        <button className="bg-red-800 rounded-lg text-white px-3 py-1 mt-2 cursor-pointer">
          View
        </button>
      </Link>
    </div>
   </>
  );
}