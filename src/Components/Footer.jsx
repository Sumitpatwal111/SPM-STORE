import React from 'react'

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950/95 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center sm:flex-row sm:text-left lg:px-8">
        <div>
          <h2 className="text-lg font-semibold text-white">SPM STORE</h2>
          <p className="mt-1 text-sm text-slate-400">
            Simple shopping, beautifully made.
          </p>
          <p className="mt-2 text-xs text-slate-500">© 2026 SPM STORE. All rights reserved.</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400 sm:justify-end">
          <a href="/" className="transition hover:text-orange-400">Home</a>
          <a href="/cart" className="transition hover:text-orange-400">Cart</a>
          <a href="/checkout" className="transition hover:text-orange-400">Checkout</a>
          <a href="/" className="transition hover:text-orange-400">Privacy Policy</a>
          <a href="/" className="transition hover:text-orange-400">Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
