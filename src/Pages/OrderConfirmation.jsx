import React from 'react'
import { CheckCircle, ArrowRight, PackageCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

const OrderConfirmation = ({ deliveryDetails }) => {
  return (
    <div className="min-h-screen bg-gray-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[80vh] max-w-3xl items-center justify-center">
        <div className="w-full rounded-3xl border border-green-700/30 bg-gray-900 p-8 shadow-xl shadow-black/30 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15">
              <CheckCircle className="h-9 w-9 text-green-400" />
            </div>

            <h2 className="text-3xl font-bold text-white">Order Confirmed!</h2>
            <p className="mt-3 text-sm leading-7 text-gray-400 sm:text-base">
              Thank you for your purchase. Your order has been confirmed and will be shipped soon.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-gray-800 bg-gray-950/70 p-5 text-left">
            <p className="text-sm font-semibold text-gray-200">Delivery Details</p>
            <p className="mt-2 text-sm text-gray-300">
              {deliveryDetails?.name || 'Customer'}
            </p>
            <p className="mt-1 text-sm text-gray-400">
              {deliveryDetails?.address || 'Shipping address received'}
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              Continue Shopping
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              to="/cart"
              className="inline-flex items-center justify-center rounded-full border border-gray-700 px-5 py-3 text-sm font-semibold text-gray-300 transition hover:border-orange-500 hover:text-orange-400"
            >
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderConfirmation