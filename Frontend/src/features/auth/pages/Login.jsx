import { useState } from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../hooks/useAuth.js'
import ContinueWithGoogle from '../components/ContinueWithGoogle.jsx'

const Login = () => {
  const { handleLogin, loading, initializing, error } = useAuth()
  const [formData, setFormData] = useState({ email: '', password: '' })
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

    if (!formData.email.trim()) {
      setLocalError('Enter your email address.')
      return
    }

    if (!formData.password) {
      setLocalError('Enter your password.')
      return
    }

    const result = await handleLogin({
      email: formData.email.trim(),
      password: formData.password,
    })
    setSuccess(Boolean(result?.success))
  }

  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_#eef0e8_0%,_#f5f4ef_48%,_#f5f4ef_100%)] text-[#242820]">
      <header className="mx-auto flex h-[clamp(2.5rem,8svh,4rem)] w-full max-w-6xl shrink-0 items-center justify-between border-b border-[#e6e6de] px-4 sm:px-10">
        <Link
          to="/login"
          className="text-[clamp(1.2rem,2.5svh,1.5rem)] font-semibold tracking-[-0.06em] text-[#242820]"
          aria-label="thrifts.onn"
        >
          thrifts<span className="text-[#73836e]">.onn</span>
        </Link>
        <p className="text-xs text-[#74776d] sm:text-sm">
          New to thrifts.onn?{' '}
          <Link
            to="/register"
            className="font-medium text-[#43543e] underline decoration-[#a8b19f] underline-offset-4 hover:text-[#242820]"
          >
            Create account
          </Link>
        </p>
      </header>

      <section className="mx-auto grid min-h-0 w-full max-w-6xl flex-1 gap-[clamp(0.35rem,1.3svh,1.5rem)] px-3 py-[clamp(0.2rem,1svh,0.75rem)] sm:px-10 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="relative hidden min-h-0 flex-col justify-between overflow-hidden rounded-[2rem] bg-[#30392e] p-[clamp(1.25rem,4svh,3rem)] lg:flex">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#172018]/35 via-[#172018]/35 to-[#172018]/80" />
          <p className="relative z-10 text-xs font-semibold uppercase tracking-[0.22em] text-white/85">
            Your next favourite
          </p>
          <div className="relative z-10 max-w-md">
            <h1 className="font-serif text-[clamp(2rem,6svh,3.75rem)] leading-[1.04] tracking-[-0.045em] text-white">
              Great style never goes out of circulation.
            </h1>
            <p className="mt-[clamp(0.5rem,2svh,1.5rem)] max-w-sm text-[clamp(0.75rem,1.6svh,1rem)] leading-[clamp(1.1rem,2.4svh,1.75rem)] text-white/85">
              Sign in and pick up where your next good find begins.
            </p>
          </div>
          <p className="relative z-10 text-sm text-white/80">
            Find it. Love it. Rewear it.
          </p>
        </aside>

        <section className="flex min-h-0 items-center justify-center rounded-[1.25rem] border border-white/80 bg-white/95 px-[clamp(0.75rem,4vw,3rem)] py-[clamp(0.5rem,1.8svh,2.5rem)] shadow-[0_24px_70px_rgba(37,43,33,0.08)] backdrop-blur-sm sm:rounded-[2rem]">
          <div className="w-full max-w-md">
            <p className="text-[clamp(0.55rem,1.3svh,0.75rem)] font-semibold uppercase tracking-[0.2em] text-[#829078]">
              Welcome back
            </p>
            <h2 className="mt-[clamp(0.15rem,0.7svh,0.75rem)] font-serif text-[clamp(1.15rem,3.4svh,2.25rem)] leading-tight tracking-[-0.04em] text-[#242820]">
              Sign in to thrifts.onn
            </h2>
            <p className="mt-2 hidden text-sm leading-6 text-[#777a71] sm:block">
              Your next one-of-a-kind find is waiting.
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
                You&apos;re signed in. Welcome back.
              </p>
            )}

            <form
              className="mt-[clamp(0.5rem,1.5svh,1.5rem)] grid gap-y-[clamp(0.5rem,1.4svh,1.25rem)]"
              onSubmit={handleSubmit}
            >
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
                    autoComplete="current-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Your password"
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

              <button
                type="submit"
                disabled={loading || initializing}
                className="mt-[clamp(0.25rem,0.8svh,0.75rem)] w-full rounded-xl bg-[#43543e] px-5 py-[clamp(0.35rem,1svh,0.85rem)] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(67,84,62,0.18)] transition hover:bg-[#354431] focus:outline-none focus:ring-4 focus:ring-[#829078]/25 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {initializing ? 'Checking your account…' : loading ? 'Signing in…' : 'Sign in'}
              </button>

             <ContinueWithGoogle/> 
            </form>

            <p className="mt-[clamp(0.5rem,1.5svh,1.5rem)] text-center text-xs text-[#898c83]">
              Thoughtfully worn. Ready for round two.
            </p>
          </div>
        </section>
      </section>
    </main>
  )
}

export default Login
