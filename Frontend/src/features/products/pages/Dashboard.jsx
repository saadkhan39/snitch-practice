import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useProduct } from '../hooks/useProduct'

const Dashboard = () => {
  const {
    handleGetSellerProducts,
    loadingSellerProducts,
    sellerProducts,
    sellerProductsError,
  } = useProduct()

  useEffect(() => {
    handleGetSellerProducts()
  }, [handleGetSellerProducts])

  return (
    <main className="min-h-dvh bg-[#f5f4ef] text-[#242820]">
      <header className="border-b border-[#e6e6de] bg-white/90">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-8">
          <Link to="/" className="text-lg font-semibold tracking-[-0.06em] sm:text-xl" aria-label="thrifts.onn home">
            thrifts<span className="text-[#73836e]">.onn</span>
          </Link>
          <Link
            to="/seller/create-product"
            className="rounded-lg bg-[#43543e] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#354431] sm:px-4 sm:text-sm"
          >
            Add a product
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-9 lg:py-12">
        <section className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#829078]">Seller studio</p>
            <h1 className="mt-2 font-serif text-3xl leading-tight tracking-[-0.045em] sm:text-4xl">
              Your products
            </h1>
            <p className="mt-2 text-sm leading-6 text-[#777a71] sm:text-base">
              Keep track of everything you have listed.
            </p>
          </div>
          {!loadingSellerProducts && !sellerProductsError && sellerProducts.length > 0 && (
            <p className="text-sm font-medium text-[#687561]">
              {sellerProducts.length} {sellerProducts.length === 1 ? 'product' : 'products'}
            </p>
          )}
        </section>

        {loadingSellerProducts && (
          <div role="status" className="rounded-2xl border border-[#e8e8e1] bg-white px-5 py-12 text-center text-sm text-[#777a71]">
            Loading your products…
          </div>
        )}

        {!loadingSellerProducts && sellerProductsError && (
          <section className="rounded-2xl border border-[#f0d7d1] bg-white px-5 py-10 text-center">
            <p role="alert" className="text-sm text-[#a34332]">{sellerProductsError}</p>
            <button
              type="button"
              onClick={handleGetSellerProducts}
              className="mt-4 rounded-lg bg-[#43543e] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#354431]"
            >
              Try again
            </button>
          </section>
        )}

        {!loadingSellerProducts && !sellerProductsError && sellerProducts.length === 0 && (
          <section className="rounded-2xl border border-[#e8e8e1] bg-white px-5 py-14 text-center shadow-[0_20px_60px_rgba(37,43,33,0.04)]">
            <span className="text-4xl text-[#829078]" aria-hidden="true">◇</span>
            <h2 className="mt-3 font-serif text-2xl tracking-[-0.03em]">Nothing listed just yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#777a71]">
              Add your first product and it will show up here.
            </p>
            <Link
              to="/seller/create-product"
              className="mt-5 inline-flex rounded-lg bg-[#43543e] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#354431]"
            >
              Add your first product
            </Link>
          </section>
        )}

        {!loadingSellerProducts && !sellerProductsError && sellerProducts.length > 0 && (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {sellerProducts.map((product) => {
              const imageUrl = product.images?.[0]?.url
              const currency = product.price?.currency || 'INR'
              const price = new Intl.NumberFormat(undefined, {
                style: 'currency',
                currency,
                maximumFractionDigits: 2,
              }).format(product.price?.amount ?? 0)

              return (
                <li
                  key={product._id}
                  className="overflow-hidden rounded-2xl border border-[#e8e8e1] bg-white shadow-[0_12px_35px_rgba(37,43,33,0.05)] sm:rounded-3xl"
                >
                  <div className="aspect-[4/3] bg-[#eff0e9]">
                    {imageUrl ? (
                      <img src={imageUrl} alt={product.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-4xl text-[#a0a397]" aria-label="No product photo">
                        ◇
                      </div>
                    )}
                  </div>
                  <div className="p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="min-w-0 break-words text-lg font-semibold capitalize tracking-[-0.02em]">
                        {product.title}
                      </h2>
                      <p className="shrink-0 text-sm font-semibold text-[#596a53]">{price}</p>
                    </div>
                    <p className="mt-2 line-clamp-3 min-h-[4.5rem] break-words text-sm leading-6 text-[#777a71]">
                      {product.description}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </main>
  )
}

export default Dashboard