import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Anchor, ArrowUpRight, Bell, CalendarDays, ChevronLeft, Clock, Download, IndianRupee,
  LayoutDashboard, Map, MoreHorizontal, Navigation, Search, Settings, Ship, Users, Wallet, X,
} from 'lucide-react'
import HarborMap from '../components/HarborMap'
import { Avatar, Badge, Button, Card, CountBadge, IconButton, LiveDot, Stars, Tabs, cx } from '../components/ui'
import { Logo, ThemeToggle } from '../components/Brand'
import { captains, dockById, docks, distanceKm, initialDispatch, inr } from '../data'

const statusTone = {
  pending: ['warning', 'Pending'],
  assigned: ['accent', 'Assigned'],
  'on-trip': ['success', 'On trip'],
  completed: ['neutral', 'Completed'],
  cancelled: ['error', 'Cancelled'],
}

const captainTone = {
  online: ['success', 'Online'],
  'on-trip': ['accent', 'On trip'],
  offline: ['neutral', 'Offline'],
}

const navItems = [
  { label: 'Overview', icon: LayoutDashboard, active: true },
  { label: 'Live map', icon: Map },
  { label: 'Rides', icon: Navigation, count: 2 },
  { label: 'Captains', icon: Users },
  { label: 'Docks', icon: Anchor },
  { label: 'Fleet', icon: Ship },
  { label: 'Payouts', icon: Wallet },
  { label: 'Settings', icon: Settings },
]

function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-outline-variant bg-surface-lowest px-4 py-5 lg:flex">
      <Logo />
      <p className="mt-1 pl-11 text-label-md text-on-surface-variant">Harbour ops · Kochi</p>
      <nav className="mt-8 space-y-1">
        {navItems.map(({ label, icon: Icon, active, count }) => (
          <a
            key={label}
            href="#"
            onClick={(e) => e.preventDefault()}
            className={cx(
              'flex h-11 items-center gap-3 rounded-full px-4 text-label-lg transition',
              active ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface',
            )}
          >
            <Icon className="size-[18px]" strokeWidth={2.25} />
            <span className="flex-1">{label}</span>
            {count ? <CountBadge>{count}</CountBadge> : null}
          </a>
        ))}
      </nav>
      <div className="mt-auto rounded-lg bg-accent p-4 text-on-accent">
        <p className="text-title-md">Monsoon alert</p>
        <p className="mt-1 text-body-md opacity-80">Wind over 30 km/h after 18:00. Yacht charters paused.</p>
      </div>
      <Link to="/" className="mt-4 inline-flex items-center gap-1 text-label-md text-on-surface-variant hover:text-on-surface">
        <ChevronLeft className="size-4" /> All apps
      </Link>
    </aside>
  )
}

function Kpi({ icon: Icon, label, value, delta, live }) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <span className="text-label-lg text-on-surface-variant">{label}</span>
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-surface-container">
          <Icon className="size-[18px]" />
        </span>
      </div>
      <p className="mt-3 flex items-center gap-2 font-display text-headline-lg tabular">
        {live && <LiveDot />} {value}
      </p>
      <p className="mt-1 inline-flex items-center gap-1 text-label-md text-secondary">
        <ArrowUpRight className="size-3.5" /> {delta}
      </p>
    </Card>
  )
}

function AssignDialog({ ride, onClose, onAssign }) {
  const from = dockById[ride.from]
  const list = useMemo(
    () =>
      captains
        .filter((c) => c.status === 'online')
        .map((c) => ({ ...c, dist: distanceKm(c, from), match: c.type === ride.type }))
        .sort((a, b) => Number(b.match) - Number(a.match) || a.dist - b.dist),
    [from, ride.type],
  )
  const [pick, setPick] = useState(list[0]?.id)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        className="animate-sheet-in w-full max-w-lg rounded-lg bg-surface-lowest p-6 shadow-float"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-headline-md">Assign captain</h3>
            <p className="mt-1 text-body-md text-on-surface-variant">
              <span className="text-mono-md text-on-surface">{ride.id}</span> · {ride.type} · {from.short} → {dockById[ride.to].short}
            </p>
          </div>
          <IconButton icon={X} label="Close" variant="flat" onClick={onClose} />
        </div>
        <div className="mt-5 space-y-2">
          {list.map((c) => (
            <label
              key={c.id}
              className={cx(
                'flex cursor-pointer items-center gap-3 rounded-md border-2 p-3 transition',
                pick === c.id ? 'border-primary bg-surface-low' : 'border-outline-variant hover:bg-surface-low',
              )}
            >
              <input type="radio" name="captain" className="sr-only" checked={pick === c.id} onChange={() => setPick(c.id)} />
              <Avatar name={c.name} />
              <span className="flex-1">
                <span className="flex items-center gap-2 text-title-md">
                  {c.name} {c.match && <Badge tone="success">Best match</Badge>}
                </span>
                <span className="text-mono-md text-on-surface-variant">{c.boat} · {c.type}</span>
              </span>
              <span className="text-right">
                <span className="block text-label-lg tabular">{Math.max(1, Math.round(c.dist * 4))} min away</span>
                <Stars value={c.rating} />
              </span>
            </label>
          ))}
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button disabled={!pick} onClick={() => onAssign(pick)}>Assign captain</Button>
        </div>
      </div>
    </div>
  )
}

export default function AdminApp() {
  const [rides, setRides] = useState(initialDispatch)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState([])
  const [assigning, setAssigning] = useState(null)

  const counts = rides.reduce((acc, r) => ({ ...acc, [r.status]: (acc[r.status] ?? 0) + 1 }), {})
  const visible = rides.filter(
    (r) =>
      (filter === 'all' || r.status === filter) &&
      (r.id.toLowerCase().includes(query.toLowerCase()) || r.rider.toLowerCase().includes(query.toLowerCase())),
  )
  const pending = rides.filter((r) => r.status === 'pending')
  const allChecked = visible.length > 0 && visible.every((r) => selected.includes(r.id))

  const assign = (rideId, captainId) => {
    setRides((rs) => rs.map((r) => (r.id === rideId ? { ...r, status: 'assigned', captain: captainId } : r)))
    setAssigning(null)
  }

  const fleet = captains
    .filter((c) => c.status !== 'offline')
    .map((c) => ({ id: c.id, x: c.x, y: c.y, tone: c.status === 'on-trip' ? 'accent' : 'dark', heading: (c.x * 7) % 360 }))

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-outline-variant bg-surface-lowest/90 px-6 backdrop-blur">
          <div className="lg:hidden"><Logo /></div>
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-on-surface-variant" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search booking ID or rider"
              className="h-11 w-full rounded-full bg-surface-container pl-11 pr-4 text-body-md outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" size="sm" icon={CalendarDays} className="max-md:hidden">Today, 20 Dec</Button>
            <ThemeToggle />
            <div className="relative">
              <IconButton icon={Bell} label="Alerts" variant="flat" />
              <CountBadge className="absolute -right-0.5 -top-0.5">3</CountBadge>
            </div>
            <Avatar name="Harbour Admin" className="size-10" />
          </div>
        </header>

        <main className="mx-auto max-w-[1280px] space-y-6 p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-headline-lg">Harbour overview</h1>
              <p className="text-body-md text-on-surface-variant">Live operations across {docks.length} docks</p>
            </div>
            <Button variant="dark" icon={Download}>Export report</Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Kpi icon={Navigation} label="Active rides" value={(counts['on-trip'] ?? 0) + (counts.assigned ?? 0)} delta="12% vs last Sun" live />
            <Kpi icon={Users} label="Captains online" value={captains.filter((c) => c.status !== 'offline').length} delta="3 more than 16:00" />
            <Kpi icon={IndianRupee} label="Fare today" value={inr(184250)} delta="8.4% vs last Sun" />
            <Kpi icon={Clock} label="Avg pickup" value="4.2 min" delta="0.6 min faster" />
          </div>

          <div className="grid gap-6 xl:grid-cols-12">
            <Card className="overflow-hidden xl:col-span-8">
              <div className="flex items-center justify-between border-b border-outline-variant px-5 py-4">
                <div className="flex items-center gap-2">
                  <LiveDot />
                  <h2 className="text-title-lg">Live fleet</h2>
                </div>
                <div className="flex gap-3 text-label-md text-on-surface-variant">
                  <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-[#111317] ring-2 ring-white" /> Available</span>
                  <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-accent ring-2 ring-[#111317]" /> On trip</span>
                  <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full border-2 border-secondary" /> Dock open</span>
                </div>
              </div>
              <div className="h-[420px]">
                <HarborMap boats={fleet} from={dockById.bol} to={dockById.fkc} />
              </div>
            </Card>

            <Card className="flex flex-col xl:col-span-4">
              <div className="flex items-center justify-between border-b border-outline-variant px-5 py-4">
                <h2 className="text-title-lg">Waiting for a captain</h2>
                <Badge tone="warning">{pending.length}</Badge>
              </div>
              <div className="flex-1 divide-y divide-outline-variant">
                {pending.length === 0 && (
                  <p className="px-5 py-10 text-center text-body-md text-on-surface-variant">All rides assigned. Nice work.</p>
                )}
                {pending.map((r) => (
                  <div key={r.id} className="px-5 py-4">
                    <div className="flex items-center justify-between">
                      <span className="text-mono-md">{r.id}</span>
                      <span className="text-label-md text-on-surface-variant tabular">{r.time}</span>
                    </div>
                    <p className="mt-1 text-title-md">{dockById[r.from].short} → {dockById[r.to].short}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-body-md text-on-surface-variant">{r.rider} · {r.type} · <b className="text-on-surface tabular">{inr(r.fare)}</b></span>
                      <Button size="sm" onClick={() => setAssigning(r)}>Assign</Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-outline-variant px-5 py-4">
                <p className="text-label-lg">Captains</p>
                <div className="mt-3 space-y-2.5">
                  {captains.slice(0, 4).map((c) => (
                    <div key={c.id} className="flex items-center gap-3">
                      <Avatar name={c.name} className="size-8 text-label-sm" />
                      <span className="flex-1 truncate text-label-lg">{c.name}</span>
                      <Badge tone={captainTone[c.status][0]} dot>{captainTone[c.status][1]}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <Card className="overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-4">
              <h2 className="text-title-lg">Dispatch</h2>
              {selected.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-label-lg">{selected.length} selected</span>
                  <Button size="sm" variant="danger" onClick={() => {
                    setRides((rs) => rs.map((r) => (selected.includes(r.id) && r.status === 'pending' ? { ...r, status: 'cancelled' } : r)))
                    setSelected([])
                  }}>Cancel pending</Button>
                </div>
              )}
            </div>
            <Tabs
              className="mt-2 px-5"
              value={filter}
              onChange={setFilter}
              tabs={[
                { value: 'all', label: 'All', count: rides.length },
                { value: 'pending', label: 'Pending', count: counts.pending ?? 0 },
                { value: 'on-trip', label: 'On trip', count: counts['on-trip'] ?? 0 },
                { value: 'completed', label: 'Completed', count: counts.completed ?? 0 },
                { value: 'cancelled', label: 'Cancelled', count: counts.cancelled ?? 0 },
              ]}
            />
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-left text-body-md">
                <thead className="bg-surface-low text-label-md text-on-surface-variant">
                  <tr>
                    <th className="w-12 px-5 py-3">
                      <input
                        type="checkbox"
                        aria-label="Select all"
                        checked={allChecked}
                        onChange={() => setSelected(allChecked ? [] : visible.map((r) => r.id))}
                        className="size-4 accent-[#111317]"
                      />
                    </th>
                    <th className="px-3 py-3 font-semibold">Booking</th>
                    <th className="px-3 py-3 font-semibold">Rider</th>
                    <th className="px-3 py-3 font-semibold">Route</th>
                    <th className="px-3 py-3 font-semibold">Type</th>
                    <th className="px-3 py-3 font-semibold">Captain</th>
                    <th className="px-3 py-3 font-semibold">Status</th>
                    <th className="px-3 py-3 text-right font-semibold">Fare</th>
                    <th className="w-28 px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {visible.map((r) => {
                    const cap = captains.find((c) => c.id === r.captain)
                    const checked = selected.includes(r.id)
                    return (
                      <tr key={r.id} className={cx('transition hover:bg-surface-low', checked && 'bg-surface-low')}>
                        <td className="px-5 py-3">
                          <input
                            type="checkbox"
                            aria-label={`Select ${r.id}`}
                            checked={checked}
                            onChange={() => setSelected((s) => (checked ? s.filter((x) => x !== r.id) : [...s, r.id]))}
                            className="size-4 accent-[#111317]"
                          />
                        </td>
                        <td className="px-3 py-3">
                          <span className="text-mono-md">{r.id}</span>
                          <span className="block text-label-md text-on-surface-variant tabular">{r.time}</span>
                        </td>
                        <td className="px-3 py-3 text-label-lg">{r.rider}</td>
                        <td className="px-3 py-3">
                          {r.from === r.to ? `${dockById[r.from].short} (round trip)` : `${dockById[r.from].short} → ${dockById[r.to].short}`}
                        </td>
                        <td className="px-3 py-3">{r.type}</td>
                        <td className="px-3 py-3">
                          {cap ? (
                            <span className="flex items-center gap-2">
                              <Avatar name={cap.name} className="size-7 text-[10px]" />
                              <span className="text-label-lg">{cap.name}</span>
                            </span>
                          ) : (
                            <span className="text-on-surface-variant">—</span>
                          )}
                        </td>
                        <td className="px-3 py-3">
                          <Badge tone={statusTone[r.status][0]} dot>{statusTone[r.status][1]}</Badge>
                        </td>
                        <td className="px-3 py-3 text-right font-display text-title-md tabular">{inr(r.fare)}</td>
                        <td className="px-5 py-3 text-right">
                          {r.status === 'pending' ? (
                            <Button size="sm" onClick={() => setAssigning(r)}>Assign</Button>
                          ) : (
                            <IconButton icon={MoreHorizontal} label="More" variant="flat" className="size-9 bg-transparent" />
                          )}
                        </td>
                      </tr>
                    )
                  })}
                  {visible.length === 0 && (
                    <tr>
                      <td colSpan={9} className="px-5 py-12 text-center text-on-surface-variant">No rides match this filter.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </main>
      </div>

      {assigning && (
        <AssignDialog ride={assigning} onClose={() => setAssigning(null)} onAssign={(cid) => assign(assigning.id, cid)} />
      )}
    </div>
  )
}
