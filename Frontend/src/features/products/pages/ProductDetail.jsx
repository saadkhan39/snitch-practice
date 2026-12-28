import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useProduct } from '../hooks/useProduct'

const ProductDetail = () => {
    const { productId } = useParams()
    const { handleGetProductById } = useProduct()
    const [product, setProduct] = useState(null)
    const [selectedImageIndex, setSelectedImageIndex] = useState(0)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
      let active = true

      const fetchProduct = async () => {
        setLoading(true)
        setError(null)
        setProduct(null)
        setSelectedImageIndex(0)

        try {
          const result = await handleGetProductById(productId)
          if (active) {
            setProduct(result)
          }
        } catch (requestError) {
          if (active) {
            setError(
              requestError.response?.data?.message
                || requestError.message
                || 'Unable to load this product. Please try again.',
            )
          }
        } finally {
          if (active) {
            setLoading(false)
          }
        }
      }

      fetchProduct()
      return () => {
        active = false
      }
    }, [handleGetProductById, productId])

    const images = product?.images ?? []
    const selectedImage = images[selectedImageIndex]?.url
    const price = product
      ? new Intl.NumberFormat(undefined, {
          style: 'currency',
          currency: product.price?.currency || 'INR',
          maximumFractionDigits: 2,
        }).format(product.price?.amount ?? 0)
      : null

    return (
      <main className="min-h-dvh bg-[#f5f4ef] text-[#242820]">
        <header className="border-b border-[#e6e6de] bg-white/90">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-8">
            <Link to="/" className="text-lg font-semibold tracking-[-0.06em] sm:text-xl" aria-label="thrifts.onn home">
              thrifts<span className="text-[#73836e]">.onn</span>
            </Link>
            <Link to="/" className="text-sm font-medium text-[#596a53] transition hover:text-[#354431]">
              Back to finds
            </Link>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
          {loading && (
            <div role="status" className="rounded-2xl border border-[#e8e8e1] bg-white px-5 py-12 text-center text-sm text-[#777a71]">
              Loading product details…
            </div>
          )}

          {!loading && error && (
            <section className="rounded-2xl border border-[#f0d7d1] bg-white px-5 py-10 text-center">
              <p role="alert" className="text-sm text-[#a34332]">{error}</p>
              <Link to="/" className="mt-4 inline-block text-sm font-semibold text-[#43543e] hover:underline">
                Return to all finds
              </Link>
            </section>
          )}

          {!loading && !error && !product && (
            <section className="rounded-2xl border border-[#e8e8e1] bg-white px-5 py-10 text-center">
              <h1 className="font-serif text-2xl">Product not found</h1>
              <p className="mt-2 text-sm text-[#777a71]">This item may have been removed or is no longer available.</p>
              <Link to="/" className="mt-4 inline-block text-sm font-semibold text-[#43543e] hover:underline">
                Return to all finds
              </Link>
            </section>
          )}

          {!loading && !error && product && (
            <article className="grid gap-8 lg:grid-cols-2 lg:gap-14">
              <section aria-label="Product images">
                <div className="overflow-hidden rounded-2xl border border-[#e8e8e1] bg-white shadow-[0_12px_35px_rgba(37,43,33,0.05)] sm:rounded-3xl">
                  {selectedImage ? (
                    <img
                      src={selectedImage}
                      alt={product.title || 'Product'}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-[#eff0e9] text-6xl text-[#a0a397]" aria-label="No product photo">
                      ◇
                    </div>
                  )}
                </div>

                {images.length > 1 && (
                  <div className="mt-3 grid grid-cols-4 gap-3" aria-label="Choose a product image">
                    {images.map((image, index) => (
                      <button
                        key={image._id || image.url}
                        type="button"
                        onClick={() => setSelectedImageIndex(index)}
                        aria-label={`View product image ${index + 1}`}
                        aria-pressed={selectedImageIndex === index}
                        className={`overflow-hidden rounded-xl border-2 bg-white transition ${
                          selectedImageIndex === index
                            ? 'border-[#596a53]'
                            : 'border-transparent hover:border-[#c5cabb]'
                        }`}
                      >
                        <img src={image.url} alt="" className="aspect-square w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </section>

              <section className="flex flex-col lg:py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#829078]">A one-of-a-kind find</p>
                <h1 className="mt-3 break-words font-serif text-3xl leading-tight tracking-[-0.045em] sm:text-4xl">
                  {product.title}
                </h1>
                <p className="mt-4 text-2xl font-semibold text-[#596a53]">{price}</p>
                <div className="my-6 border-t border-[#e1e2d9]" />
                <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#555b50]">About this piece</h2>
                <p className="mt-3 whitespace-pre-line break-words text-sm leading-7 text-[#777a71] sm:text-base">
                  {product.description || 'No description provided.'}
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    className="rounded-xl bg-[#43543e] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#354431] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#43543e]"
                  >
                    Add to cart
                  </button>
                  <button
                    type="button"
                    className="rounded-xl border border-[#43543e] bg-white px-5 py-3.5 text-sm font-semibold text-[#43543e] transition hover:bg-[#f0f2ec] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#43543e]"
                  >
                    Buy now
                  </button>
                </div>
              </section>
            </article>
          )}
        </div>
      </main>
    )
}

export default ProductDetail