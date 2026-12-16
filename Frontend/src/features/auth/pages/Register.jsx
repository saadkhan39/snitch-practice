import { useState } from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../hooks/useAuth.js'
import ContinueWithGoogle from '../components/ContinueWithGoogle.jsx'

const initialFormData = {
  fullname: '',
  email: '',
  password: '',
  contact: '',
  isSeller: false,
}

const Register = () => {
  const { handleRegister, loading, initializing, error } = useAuth()
  const [formData, setFormData] = useState(initialFormData)
  const [showPassword, setShowPassword] = useState(false)
  const [localError, setLocalError] = useState('')
  const [success, setSuccess] = useState(false)
  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
    setLocalError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLocalError('')
    setSuccess(false)

    if (formData.fullname.trim().length < 3) {
      setLocalError('Please enter your full name (at least 3 characters).')
      return
    }

    if (!/^\d{10}$/.test(formData.contact.trim())) {
      setLocalError('Enter a 10-digit contact number.')
      return
    }

    if (formData.password.length < 6) {
      setLocalError('Password must be at least 6 characters.')
      return
    }

    const result = await handleRegister({
      ...formData,
      fullname: formData.fullname.trim(),
      email: formData.email.trim(),
      contact: formData.contact.trim(),
    })
    setSuccess(Boolean(result?.success))
  }

  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_#eef0e8_0%,_#f5f4ef_48%,_#f5f4ef_100%)] text-[#242820]">
      <header className="mx-auto flex h-[clamp(2.5rem,8svh,4rem)] w-full max-w-6xl shrink-0 items-center justify-between border-b border-[#e6e6de] px-4 sm:px-10">
        <Link
          to="/register"
          className="text-[clamp(1.2rem,2.5svh,1.5rem)] font-semibold tracking-[-0.06em] text-[#242820]"
          aria-label="thrifts.onn home"
        >
          thrifts<span className="text-[#73836e]">.onn</span>
        </Link>
        <p className="text-xs text-[#74776d] sm:text-sm">
          Already a member?{' '}
          <Link
            to="/login"
            className="font-medium text-[#43543e] underline decoration-[#a8b19f] underline-offset-4 hover:text-[#242820]"
          >
            Sign in
          </Link>
        </p>
      </header>

      <section className="mx-auto grid min-h-0 w-full max-w-6xl flex-1 gap-[clamp(0.35rem,1.3svh,1.5rem)] px-3 py-[clamp(0.2rem,1svh,0.75rem)] sm:px-10 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="relative hidden min-h-0 flex-col justify-between overflow-hidden rounded-[2rem] bg-[#30392e] p-[clamp(1.25rem,4svh,3rem)] lg:flex">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1400&q=85"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#172018]/35 via-[#172018]/35 to-[#172018]/80" />
          <p className="relative z-10 text-xs font-semibold uppercase tracking-[0.22em] text-white/85">
            Pre-loved, re-loved
          </p>
          <div className="relative z-10 max-w-md">
            <h1 className="font-serif text-[clamp(2rem,6svh,3.75rem)] leading-[1.04] tracking-[-0.045em] text-white">
              Good finds deserve a second life.
            </h1>
            <p className="mt-[clamp(0.5rem,2svh,1.5rem)] max-w-sm text-[clamp(0.75rem,1.6svh,1rem)] leading-[clamp(1.1rem,2.4svh,1.75rem)] text-white/85">
              Join a community giving pre-loved pieces a place in someone
              else&apos;s story.
            </p>
          </div>
          <p className="relative z-10 text-sm text-white/80">Find it. Love it. Rewear it.</p>
        </aside>

        <section className="flex min-h-0 items-center justify-center rounded-[1.25rem] border border-white/80 bg-white/95 px-[clamp(0.75rem,4vw,3rem)] py-[clamp(0.5rem,1.8svh,2.5rem)] shadow-[0_24px_70px_rgba(37,43,33,0.08)] backdrop-blur-sm sm:rounded-[2rem]">
          <div className="w-full max-w-md">
            <p className="text-[clamp(0.55rem,1.3svh,0.75rem)] font-semibold uppercase tracking-[0.2em] text-[#829078]">
              Create your account
            </p>
            <h2 className="mt-[clamp(0.15rem,0.7svh,0.75rem)] font-serif text-[clamp(1.15rem,3.4svh,2.25rem)] leading-tight tracking-[-0.04em] text-[#242820]">
              Welcome to thrifts.onn
            </h2>
            <p className="mt-2 hidden text-sm leading-6 text-[#777a71] sm:block">
              Sign up to discover your next well-loved favourite.
            </p>

            {localError && (
              <p
                role="alert"
                className="mt-2 rounded-xl bg-[#fff1ed] px-3 py-2 text-xs text-[#a34332] sm:mt-4 sm:px-4 sm:py-3 sm:text-sm"
              >
                {localError}
              </p>
            )}

            {error && !localError && !success && !loading && !initializing && (
              <p
                role="alert"
                className="mt-2 rounded-xl bg-[#fff1ed] px-3 py-2 text-xs text-[#a34332] sm:mt-4 sm:px-4 sm:py-3 sm:text-sm"
              >
                {error}
              </p>
            )}

            {success && (
              <p
                role="status"
                className="mt-2 rounded-xl bg-[#edf3e9] px-3 py-2 text-xs text-[#43543e] sm:mt-4 sm:px-4 sm:py-3 sm:text-sm"
              >
                Your account is ready. Welcome to thrifts.onn.
              </p>
            )}

            <form
              className="mt-[clamp(0.25rem,1svh,1.25rem)] grid grid-cols-1 gap-x-5 gap-y-[clamp(0.25rem,0.9svh,0.9rem)] sm:grid-cols-2"
              onSubmit={handleSubmit}
            >
              <div>
                <label
                  htmlFor="fullname"
                  className="mb-[clamp(0.1rem,0.45svh,0.5rem)] block text-xs font-medium text-[#454a40] sm:text-sm"
                >
                  Full name
                </label>
                <input
                  id="fullname"
                  name="fullname"
                  type="text"
                  autoComplete="name"
                  minLength={3}
                  required
                  value={formData.fullname}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-[#e2e4dd] bg-[#fcfcfa] px-3 py-[clamp(0.25rem,0.8svh,0.75rem)] text-sm outline-none transition placeholder:text-[#a0a397] focus:border-[#829078] focus:ring-4 focus:ring-[#829078]/10 sm:px-4"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-[clamp(0.1rem,0.45svh,0.5rem)] block text-xs font-medium text-[#454a40] sm:text-sm"
                >
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#e2e4dd] bg-[#fcfcfa] px-3 py-[clamp(0.25rem,0.8svh,0.75rem)] text-sm outline-none transition placeholder:text-[#a0a397] focus:border-[#829078] focus:ring-4 focus:ring-[#829078]/10 sm:px-4"
                />
              </div>

              <div>
                <label
                  htmlFor="contact"
                  className="mb-[clamp(0.1rem,0.45svh,0.5rem)] block text-xs font-medium text-[#454a40] sm:text-sm"
                >
                  Contact number
                </label>
                <input
                  id="contact"
                  name="contact"
                  type="tel"
                  autoComplete="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="10-digit number"
                  className="w-full rounded-xl border border-[#e2e4dd] bg-[#fcfcfa] px-3 py-[clamp(0.25rem,0.8svh,0.75rem)] text-sm outline-none transition placeholder:text-[#a0a397] focus:border-[#829078] focus:ring-4 focus:ring-[#829078]/10 sm:px-4"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-[clamp(0.1rem,0.45svh,0.5rem)] block text-xs font-medium text-[#454a40] sm:text-sm"
                >
                  Password
                </label>
                <div className="flex rounded-xl border border-[#e2e4dd] bg-[#fcfcfa] transition focus-within:border-[#829078] focus-within:ring-4 focus-within:ring-[#829078]/10">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    minLength={6}
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="At least 6 characters"
                    className="min-w-0 flex-1 rounded-xl bg-transparent px-3 py-[clamp(0.25rem,0.8svh,0.75rem)] text-sm outline-none placeholder:text-[#a0a397] sm:px-4"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="px-3 text-xs font-medium text-[#687561] hover:text-[#242820] sm:px-4"
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              <fieldset className="sm:col-span-2">
                <legend className="mb-1 text-xs font-medium text-[#454a40] sm:mb-2 sm:text-sm">
                  I&apos;m here to
                </legend>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#e2e4dd] px-3 py-[clamp(0.25rem,0.8svh,0.75rem)] text-xs text-[#555a50] transition has-[:checked]:border-[#829078] has-[:checked]:bg-[#f3f6f0] focus-within:ring-2 focus-within:ring-[#829078]/20 sm:gap-3 sm:px-4 sm:text-sm">
                    <input
                      type="radio"
                      name="accountType"
                      value="buyer"
                      checked={!formData.isSeller}
                      onChange={() =>
                        setFormData((current) => ({ ...current, isSeller: false }))
                      }
                      className="h-4 w-4 accent-[#596a53]"
                    />
                    Find pieces
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#e2e4dd] px-3 py-[clamp(0.25rem,0.8svh,0.75rem)] text-xs text-[#555a50] transition has-[:checked]:border-[#829078] has-[:checked]:bg-[#f3f6f0] focus-within:ring-2 focus-within:ring-[#829078]/20 sm:gap-3 sm:px-4 sm:text-sm">
                    <input
                      type="radio"
                      name="accountType"
                      value="seller"
                      checked={formData.isSeller}
                      onChange={() =>
                        setFormData((current) => ({ ...current, isSeller: true }))
                      }
                      className="h-4 w-4 accent-[#596a53]"
                    />
                    Sell items
                  </label>
                </div>
              </fieldset>

              <button
                type="submit"
                disabled={loading || initializing}
                className="w-full rounded-xl bg-[#43543e] px-5 py-[clamp(0.35rem,1svh,0.85rem)] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(67,84,62,0.18)] transition hover:bg-[#354431] focus:outline-none focus:ring-4 focus:ring-[#829078]/25 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
              >
                {initializing
                  ? 'Checking your account…'
                  : loading
                    ? 'Creating your account…'
                    : 'Create account'}
              </button>
              <div className="sm:col-span-2">
                <ContinueWithGoogle />
              </div>

            </form>

          </div>
        </section>
      </section>
    </main>
  )
}

export default Register
