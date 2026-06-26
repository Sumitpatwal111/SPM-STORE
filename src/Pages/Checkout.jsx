import React, { useState } from "react";
import { useCart } from "../Context/CartContext";
import { MapPin, Zap } from "lucide-react";
import OrderConfirmation from "./OrderConfirmation";

const Checkout = () => {
  const { cart = [], cartTotal, clearCart } = useCart();
  const [deliveryDetails, setDeliveryDetails] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });
  const [isConfirmed, setIsConfirmed] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDeliveryDetails((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setIsConfirmed(true);
  };
  if (isConfirmed)
    return <OrderConfirmation deliveryDetails={deliveryDetails} />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 sm:mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-orange-400/80">
            Checkout
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Finalize Your Order
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-gray-400 sm:text-base">
            Enter your shipping details and confirm your purchase in a few quick steps.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="rounded-3xl border border-gray-800 bg-gray-900/90 p-6 shadow-2xl shadow-black/40 sm:p-8 lg:p-10">
            <div className="mb-8 flex items-center gap-3 border-b border-gray-800 pb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Shipping Details</h3>
                <p className="text-sm text-gray-400">
                  We’ll deliver your order safely and quickly.
                </p>
              </div>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {Object.keys(deliveryDetails).map((key) => (
                <div key={key}>
                  <label
                    htmlFor={key}
                    className="mb-1 block text-sm font-semibold capitalize text-gray-300"
                  >
                    {key === "zip" ? "ZIP Code" : key}
                  </label>
                  <input
                    onChange={handleChange}
                    type={key === "zip" ? "number" : "text"}
                    id={key}
                    name={key}
                    value={deliveryDetails[key]}
                    required
                    className="mt-1 block w-full rounded-2xl border border-gray-700 bg-gray-800/90 px-4 py-3 text-white placeholder-gray-500 shadow-inner outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30"
                  />
                </div>
              ))}

              <div className="pt-2">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-5 py-4 text-lg font-extrabold uppercase tracking-wider text-white shadow-lg shadow-orange-800/50 transition duration-300 hover:bg-orange-700 hover:ring-4 hover:ring-orange-600/50"
                >
                  <Zap className="h-5 w-5" />
                  <span>Pay and Confirm Order</span>
                </button>
              </div>
            </form>
          </div>

          <aside className="rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-600/15 to-orange-500/5 p-6 shadow-xl shadow-orange-950/30 backdrop-blur sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/20 text-orange-400">
                <Zap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Order Summary</h3>
                <p className="text-sm text-gray-400">Secure checkout</p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-gray-800/80 bg-gray-950/70 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h4 className="text-sm font-semibold text-gray-200">Selected Items</h4>
                <span className="text-xs uppercase tracking-[0.25em] text-gray-500">
                  {cart.length} item{cart.length === 1 ? "" : "s"}
                </span>
              </div>

              <div className="space-y-3">
                {cart.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-gray-700 px-3 py-3 text-sm text-gray-400">
                    No products selected yet.
                  </p>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-gray-800/70 bg-gray-900/70 px-3 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white">{item.name}</p>
                        <p className="mt-1 text-xs text-gray-400">Qty {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-orange-300">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500">
                          ₹{item.price.toFixed(2)} each
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-4 space-y-3 border-t border-gray-800 pt-4">
                <div className="flex items-center justify-between text-sm text-gray-300">
                  <span>Subtotal</span>
                  <span>₹{Number(cartTotal || 0).toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-300">
                  <span>Shipping</span>
                  <span className="text-emerald-400">Free</span>
                </div>
                <div className="flex items-center justify-between border-t border-gray-800 pt-3 text-base font-semibold text-white">
                  <span>Total</span>
                  <span>₹{Number(cartTotal || 0).toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-orange-500/20 bg-orange-500/10 p-4 text-sm text-gray-300">
              <p className="font-semibold text-orange-300">Fast and secure payment</p>
              <p className="mt-1 text-gray-400">
                Your order will be processed instantly after confirmation.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
