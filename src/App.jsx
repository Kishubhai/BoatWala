import { Link, Route, Routes } from 'react-router-dom'
import { Anchor, ArrowRight, Navigation, ShieldCheck } from 'lucide-react'
import RiderApp from './rider/RiderApp'
import CaptainApp from './captain/CaptainApp'
import AdminApp from './admin/AdminApp'
import { Logo, ThemeToggle, useTheme } from './components/Brand'

const apps = [
  {
    to: '/rider',
    icon: Navigation,
    title: 'Rider app',
    body: 'Book instant rides, shuttles and hourly charters between docks.',
  },
  {
    to: '/captain',
    icon: Anchor,
    title: 'Captain app',
    body: 'Go online, accept ride requests and track today’s earnings.',
  },
  {
    to: '/admin',
    icon: ShieldCheck,
    title: 'Admin dashboard',
    body: 'Watch the live fleet, dispatch rides and assign captains.',
  },
]

function Hub() {
  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Logo />
        <ThemeToggle />
      </header>
      <main className="mx-auto max-w-5xl px-6 pb-16 pt-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-secondary-container px-3 py-1 text-label-md text-on-secondary-container">
          <span className="size-1.5 rounded-full bg-secondary" /> 42 captains online in Kochi
        </span>
        <h1 className="mt-5 max-w-2xl text-display-lg max-sm:text-display-mobile">
          Rides on water, <span className="bg-accent px-1.5 text-on-accent">one tap</span> away.
        </h1>
        <p className="mt-4 max-w-xl text-body-lg text-on-surface-variant">
          BoatWala connects riders, captains and harbour operators. Pick an app to preview.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {apps.map(({ to, icon: Icon, title, body }) => (
            <Link
              key={to}
              to={to}
              className="group flex flex-col rounded-lg border border-outline-variant bg-surface-lowest p-6 transition duration-100 hover:border-on-surface hover:shadow-float"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-md bg-accent text-on-accent">
                <Icon className="size-6" strokeWidth={2.25} />
              </span>
              <h2 className="mt-5 text-title-lg">{title}</h2>
              <p className="mt-1.5 flex-1 text-body-md text-on-surface-variant">{body}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-label-lg">
                Open <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}

export default function App() {
  useTheme()
  return (
    <Routes>
      <Route path="/" element={<Hub />} />
      <Route path="/rider" element={<RiderApp />} />
      <Route path="/captain" element={<CaptainApp />} />
      <Route path="/admin" element={<AdminApp />} />
    </Routes>
  )
}
