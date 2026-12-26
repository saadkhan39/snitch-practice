import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useProduct } from '../hooks/useProduct.js'

const initialForm = {
  title: '',
  description: '',
  priceAmount: '',
  priceCurrency: 'INR',
}

const currencies = ['INR', 'USD', 'EUR', 'GBP', 'JPY']
const maxImages = 7
const maxImageSize = 5 * 1024 * 1024

const CreateProduct = () => {
  const { handleCreateProduct, creating, createError } = useProduct()
  const [form, setForm] = useState(initialForm)
  const [images, setImages] = useState([])
  const [previews, setPreviews] = useState([])
  const [localError, setLocalError] = useState('')
  const [success, setSuccess] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    const urls = images.map((image) => URL.createObjectURL(image))
    setPreviews(urls)
    return () => urls.forEach((url) => URL.revokeObjectURL(url))
  }, [images])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setLocalError('')
    setSuccess(false)
  }

  const handleImageChange = (event) => {
    const selected = Array.from(event.target.files || [])
    setLocalError('')
    setSuccess(false)

    if (selected.length > maxImages) {
      setLocalError(`Choose no more than ${maxImages} images.`)
      event.target.value = ''
      return
    }

    if (selected.some((image) => !image.type.startsWith('image/'))) {
      setLocalError('Please choose image files only.')
      event.target.value = ''
      return
    }

    if (selected.some((image) => image.size > maxImageSize)) {
      setLocalError('Each image must be 5 MB or smaller.')
      event.target.value = ''
      return
    }

    setImages(selected)
  }

  const removeImage = (indexToRemove) => {
    setImages((current) => current.filter((_, index) => index !== indexToRemove))
    if (inputRef.current) inputRef.current.value = ''
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLocalError('')
    setSuccess(false)

    if (!images.length) {
      setLocalError('Add at least one product photo to continue.')
      return
    }

    const amount = Number(form.priceAmount)
    if (!Number.isFinite(amount) || amount <= 0) {
      setLocalError('Enter a price greater than zero.')
      return
    }

    const payload = new FormData()
    payload.append('title', form.title.trim())
    payload.append('description', form.description.trim())
    payload.append('priceAmount', String(amount))
    payload.append('priceCurrency', form.priceCurrency)
    images.forEach((image) => payload.append('images', image))

    const result = await handleCreateProduct(payload)
    if (result?.success) {
      setSuccess(true)
      setForm(initialForm)
      setImages([])
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  const formattedPrice = Number(form.priceAmount) > 0
    ? new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: form.priceCurrency,
      maximumFractionDigits: 2,
    }).format(Number(form.priceAmount))
    : 'Your price'

  return (
    <main className="min-h-dvh bg-[#f5f4ef] text-[#242820]">
      <header className="border-b border-[#e6e6de] bg-white/90">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-8">
          <Link to="/" className="text-lg font-semibold tracking-[-0.06em] sm:text-xl" aria-label="thrifts.onn home">
            thrifts<span className="text-[#73836e]">.onn</span>
          </Link>
          <Link to="/" className="rounded-lg px-2 py-2 text-xs font-medium text-[#687561] transition hover:bg-[#f3f5ef] hover:text-[#242820] sm:px-3 sm:text-sm">
            Back to home
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-9 lg:py-12">
        <div className="mb-6 max-w-2xl sm:mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#829078]">Seller studio</p>
          <h1 className="mt-2 font-serif text-3xl leading-[1.08] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
            Give a good find a new home.
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#777a71] sm:text-base">
            Add the details and a few photos to get your pre-loved piece ready for its next chapter.
          </p>
        </div>

        <div className="grid min-w-0 gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(17rem,0.8fr)]">
          <section className="min-w-0 rounded-2xl border border-[#e8e8e1] bg-white p-4 shadow-[0_20px_60px_rgba(37,43,33,0.06)] sm:rounded-3xl sm:p-6 lg:p-8">
            {localError && (
              <p role="alert" className="mb-5 rounded-xl bg-[#fff1ed] px-4 py-3 text-sm text-[#a34332]">{localError}</p>
            )}
            {createError && !localError && !success && (
              <p role="alert" className="mb-5 rounded-xl bg-[#fff1ed] px-4 py-3 text-sm text-[#a34332]">{createError}</p>
            )}
            {success && (
              <p role="status" className="mb-5 rounded-xl bg-[#edf3e9] px-4 py-3 text-sm text-[#43543e]">
                Product published successfully.
              </p>
            )}

            <form className="space-y-5 sm:space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="title" className="mb-2 block text-sm font-medium text-[#454a40]">Product name</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  required
                  maxLength={120}
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Vintage denim jacket"
                  className="w-full min-w-0 rounded-xl border border-[#e2e4dd] bg-[#fcfcfa] px-4 py-3 text-base outline-none transition placeholder:text-[#a0a397] focus:border-[#829078] focus:ring-4 focus:ring-[#829078]/10 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="description" className="mb-2 block text-sm font-medium text-[#454a40]">Description</label>
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={5}
                  maxLength={2000}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Share the fit, condition, materials, and anything else shoppers should know."
                  className="w-full min-w-0 resize-y rounded-xl border border-[#e2e4dd] bg-[#fcfcfa] px-4 py-3 text-base leading-6 outline-none transition placeholder:text-[#a0a397] focus:border-[#829078] focus:ring-4 focus:ring-[#829078]/10 sm:text-sm"
                />
                <p className="mt-1 text-right text-xs text-[#92958b]">{form.description.length}/2000</p>
              </div>

              <div>
                <label htmlFor="priceAmount" className="mb-2 block text-sm font-medium text-[#454a40]">Price</label>
                <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2 sm:flex sm:gap-3">
                  <select
                    id="priceCurrency"
                    name="priceCurrency"
                    value={form.priceCurrency}
                    onChange={handleChange}
                    aria-label="Price currency"
                    className="w-full rounded-xl border border-[#e2e4dd] bg-[#fcfcfa] px-2 py-3 text-base outline-none focus:border-[#829078] focus:ring-4 focus:ring-[#829078]/10 sm:w-28 sm:px-3 sm:text-sm"
                  >
                    {currencies.map((currency) => <option key={currency} value={currency}>{currency}</option>)}
                  </select>
                  <input
                    id="priceAmount"
                    name="priceAmount"
                    type="number"
                    inputMode="decimal"
                    min="0.01"
                    step="0.01"
                    required
                    value={form.priceAmount}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="min-w-0 rounded-xl border border-[#e2e4dd] bg-[#fcfcfa] px-4 py-3 text-base outline-none transition placeholder:text-[#a0a397] focus:border-[#829078] focus:ring-4 focus:ring-[#829078]/10 sm:flex-1 sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label htmlFor="images" className="text-sm font-medium text-[#454a40]">Product photos</label>
                  <span className="text-right text-[0.7rem] leading-4 text-[#92958b] sm:text-xs">Up to 7 · 5 MB each</span>
                </div>
                <label
                  htmlFor="images"
                  className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#cdd2c6] bg-[#fafbf8] px-3 py-6 text-center transition hover:border-[#829078] hover:bg-[#f5f7f2] focus-within:ring-4 focus-within:ring-[#829078]/10 sm:px-5 sm:py-8"
                >
                  <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#edf1e9] text-xl text-[#596a53]" aria-hidden="true">+</span>
                  <span className="text-sm font-semibold text-[#43543e]">Choose photos</span>
                  <span className="mt-1 text-xs text-[#85897e]">JPG, PNG, GIF, or WEBP</span>
                  <input
                    ref={inputRef}
                    id="images"
                    name="images"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="sr-only"
                  />
                </label>

                {previews.length > 0 && (
                  <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
                    {previews.map((preview, index) => (
                      <li key={preview} className="group relative aspect-square min-w-0 overflow-hidden rounded-xl bg-[#f0f0eb]">
                        <img src={preview} alt={`Product photo ${index + 1}`} className="h-full w-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          aria-label={`Remove photo ${index + 1}`}
                          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#242820]/80 text-white transition hover:bg-[#242820] sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                        >
                          ×
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="submit"
                disabled={creating}
                className="min-h-12 w-full rounded-xl bg-[#43543e] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(67,84,62,0.18)] transition hover:bg-[#354431] focus:outline-none focus:ring-4 focus:ring-[#829078]/25 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {creating ? 'Publishing product…' : 'Publish product'}
              </button>
            </form>
          </section>

          <aside className="grid min-w-0 gap-5 sm:grid-cols-2 lg:sticky lg:top-6 lg:grid-cols-1 lg:self-start">
            <section className="min-w-0 overflow-hidden rounded-2xl border border-[#e8e8e1] bg-white shadow-[0_20px_60px_rgba(37,43,33,0.06)] sm:rounded-3xl">
              <div className="aspect-[4/3] bg-[#eff0e9]">
                {previews[0] ? (
                  <img src={previews[0]} alt="Product preview" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-[#a0a397]">
                    <span className="text-4xl" aria-hidden="true">◇</span>
                    <span className="mt-2 text-xs">Your first photo goes here</span>
                  </div>
                )}
              </div>
              <div className="p-4 sm:p-5">
                <p className="break-words text-lg font-semibold tracking-[-0.02em]">{form.title.trim() || 'Your product name'}</p>
                <p className="mt-1 text-sm font-medium text-[#596a53]">{formattedPrice}</p>
                <p className="mt-3 line-clamp-3 min-h-12 break-words text-sm leading-6 text-[#777a71]">
                  {form.description.trim() || 'Your description will help shoppers understand what makes this piece special.'}
                </p>
              </div>
            </section>

            <section className="rounded-2xl bg-[#30392e] p-5 text-white sm:rounded-3xl sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/65">Before you publish</p>
              <ul className="mt-4 space-y-3 text-sm leading-5 text-white/90">
                <li className="flex gap-3"><span className="text-[#c1d0b8]">✓</span><span>Use clear, well-lit photos.</span></li>
                <li className="flex gap-3"><span className="text-[#c1d0b8]">✓</span><span>Describe the item&apos;s condition honestly.</span></li>
                <li className="flex gap-3"><span className="text-[#c1d0b8]">✓</span><span>Set a price you feel good about.</span></li>
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default CreateProduct
