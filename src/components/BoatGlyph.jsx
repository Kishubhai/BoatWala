const paths = {
  ferry: (
    <>
      <path d="M6 30h52l-6 10H12z" fill="#111317" />
      <rect x="14" y="18" width="36" height="12" rx="2" fill="#FFD400" stroke="#111317" strokeWidth="2" />
      <path d="M19 22h5M28 22h5M37 22h5" stroke="#111317" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="28" y="10" width="8" height="8" rx="1" fill="#111317" />
    </>
  ),
  speed: (
    <>
      <path d="M4 32h44c6 0 10-2 12-6l-2 8c-2 5-6 7-12 7H12z" fill="#111317" />
      <path d="M20 32l8-12h12l6 12z" fill="#FFD400" stroke="#111317" strokeWidth="2" strokeLinejoin="round" />
      <path d="M30 22l-4 8" stroke="#111317" strokeWidth="2" />
    </>
  ),
  auto: (
    <>
      <path d="M8 32h48l-5 9H13z" fill="#111317" />
      <path d="M16 32V20c0-3 2-5 5-5h22c3 0 5 2 5 5v12" fill="#FFD400" stroke="#111317" strokeWidth="2" />
      <path d="M14 18c6-6 30-6 36 0" stroke="#007A5A" strokeWidth="4" strokeLinecap="round" fill="none" />
      <rect x="22" y="22" width="20" height="7" rx="1.5" fill="#fff" stroke="#111317" strokeWidth="1.5" />
    </>
  ),
  yacht: (
    <>
      <path d="M4 34h56l-8 8H10z" fill="#111317" />
      <path d="M12 34l6-8h26l8 8z" fill="#fff" stroke="#111317" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 26V6l14 18z" fill="#FFD400" stroke="#111317" strokeWidth="2" strokeLinejoin="round" />
      <path d="M30 26V10L20 24z" fill="#fff" stroke="#111317" strokeWidth="2" strokeLinejoin="round" />
    </>
  ),
}

export default function BoatGlyph({ kind, className = 'h-10 w-14' }) {
  return (
    <svg viewBox="0 0 64 46" className={className} aria-hidden>
      <path d="M2 43c5 0 5-2 10-2s5 2 10 2 5-2 10-2 5 2 10 2 5-2 10-2 5 2 10 2" stroke="#60A5FA" strokeWidth="2" fill="none" />
      {paths[kind]}
    </svg>
  )
}
