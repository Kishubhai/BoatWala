import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { NATIVE_APP } from '../native'

export default function PhoneFrame({ title, children, side }) {
  if (NATIVE_APP) {
    return <div className="relative h-[100dvh] w-full overflow-hidden bg-background">{children}</div>
  }
  return (
    <div className="min-h-screen bg-surface-container">
      <div className="mx-auto flex max-w-6xl items-start justify-center gap-10 px-4 py-6 lg:py-10">
        <div className="hidden w-64 shrink-0 pt-6 lg:block">
          <Link to="/" className="inline-flex items-center gap-2 text-label-lg text-on-surface-variant hover:text-on-surface">
            <ArrowLeft className="size-4" /> All apps
          </Link>
          <h1 className="mt-4 text-headline-lg">{title}</h1>
          {side}
        </div>

        <div className="relative h-[844px] w-[390px] max-w-full shrink-0 overflow-hidden rounded-[44px] border-[10px] border-[#111317] bg-background shadow-2xl max-sm:h-[100dvh] max-sm:rounded-none max-sm:border-0">
          {children}
        </div>
      </div>
    </div>
  )
}

export function StatusBar({ light }) {
  if (NATIVE_APP) return null
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 top-0 z-30 flex h-11 items-center justify-between px-7 text-[13px] font-semibold tabular ${
        light ? 'text-white' : 'text-on-surface'
      }`}
    >
      <span>4:21</span>
      <span className="flex items-center gap-1.5">
        <svg viewBox="0 0 18 12" className="h-3 w-4 fill-current"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2" width="3" height="10" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
        <svg viewBox="0 0 26 12" className="h-3 w-6"><rect x="0.5" y="0.5" width="22" height="11" rx="3" fill="none" stroke="currentColor" /><rect x="2.5" y="2.5" width="15" height="7" rx="1.5" fill="currentColor" /><rect x="24" y="4" width="2" height="4" rx="1" fill="currentColor" /></svg>
      </span>
    </div>
  )
}
