import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <div className="bg-red-800 text-white p-6 flex justify-between gap-8">
        <Link 
          to="/" 
          className="hover:font-semibold transition duration-300"
        >
          Shop
        </Link>

        <Link 
          to="/cart" 
          className="hover:font-semibold transition duration-300"
        >
          Cart
        </Link>
      </div>
    </>
  );
}