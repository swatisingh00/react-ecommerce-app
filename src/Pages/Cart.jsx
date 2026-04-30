import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, totalPrice } = useContext(CartContext);

  return (
    <>
      <div className="p-4">
        <h1 className="text-xl font-bold">Cart</h1>

        {cart.map((item) => (
          <div key={item.id} className="flex justify-between border p-2 my-2">
            <p>{item.title}</p>
            <button
              onClick={() => removeFromCart(item.id)}
              className="bg-red-800 text-white px-2 rounded-lg py-1.5"
            >
              Remove
            </button>
          </div>
        ))}

        <h2 className="font-bold mt-4">Total: ₹ {totalPrice}</h2>
      </div>
    </>
  );
}
