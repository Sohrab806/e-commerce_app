import { X } from "lucide-react";
import { useCart } from "./CartContext";
import { LeftOutlined , RightOutlined } from "@ant-design/icons";

export default function CartDrawer() {
  const {addToCart, cartOpen, setCartOpen, cartItems, removeFromCart , deductFromCart } = useCart();

  return (
    <>
      {/* overlay */}
      {cartOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setCartOpen(false)}
        />
      )}

      {/* drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg z-50
        transform transition-transform duration-300
        ${cartOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-semibold text-lg">Your Cart</h2>
          <button onClick={() => setCartOpen(false)}>
            <X />
          </button>
        </div>

        {/* body */}
        <div className="p-4 space-y-4 overflow-y-auto h-[calc(100%-140px)]">
          {cartItems.length === 0 && (
            <p className="text-gray-500 text-sm">Cart is empty</p>
          )}

          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-center border p-2 rounded"
            >
              <div className="">
                <p className=" text-teal-500 font-medium">{item.productName}</p>
                <p className="flex text-sm text-bold">
                  ৳{item.price} × <span onClick={()=>{
                    deductFromCart(item)
                  }}  className=" mx-2 hover:border hover:bg-gray-200 "><LeftOutlined /></span> {item.qty} <span onClick={()=>{addToCart(item)}} className=" mx-2 hover:border hover:bg-gray-200 "><RightOutlined /></span>
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item._id)}
                className="text-red-500 text-sm"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* footer */}
        <div className="p-4 border-t">
          <button className=" cursor-pointer w-full bg-teal-500 text-white py-2 rounded">
            Checkout
          </button>
        </div>
      </div>
    </>
  );
}
