import React from 'react'

const GoogleIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 18 18"
    className="h-[18px] w-[18px]"
  >
    <path fill="#4285F4" d="M17.64 9.205c0-.638-.057-1.252-.164-1.841H9v3.482h4.844a4.14 4.14 0 0 1-1.798 2.716v2.259h2.909c1.702-1.567 2.685-3.874 2.685-6.616Z" />
    <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.909-2.259c-.806.54-1.836.859-3.047.859-2.344 0-4.328-1.584-5.037-3.712H.957v2.332A8.997 8.997 0 0 0 9 18Z" />
    <path fill="#FBBC05" d="M3.963 10.708A5.41 5.41 0 0 1 3.677 9c0-.593.102-1.17.286-1.708V4.96H.957A8.997 8.997 0 0 0 0 9c0 1.45.347 2.823.957 4.04l3.006-2.332Z" />
    <path fill="#EA4335" d="M9 3.58c1.321 0 2.507.454 3.44 1.346l2.58-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.96L3.963 7.292C4.672 5.164 6.656 3.58 9 3.58Z" />
  </svg>
)

const ContinueWithGoogle = ({ label = 'Continue with Google' }) => {
  return (
    <a
      href="/api/auth/google"
      className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#e2e4dd] bg-white px-5 py-[clamp(0.35rem,1svh,0.85rem)] text-sm font-semibold text-[#454a40] shadow-[0_4px_14px_rgba(37,43,33,0.04)] transition hover:border-[#cbd1c4] hover:bg-[#fafbf8] focus:outline-none focus:ring-4 focus:ring-[#829078]/20"
    >
      <GoogleIcon />
      <span>{label}</span>
    </a>
  )
}

export default ContinueWithGoogle