import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft, Clock, CreditCard, Home, LocateFixed, Menu, MessageSquare, Minus, Phone,
  Plus, Search, Share2, ShieldAlert, Star, Users, Briefcase, MapPin, Check, Timer, X,
} from 'lucide-react'
import PhoneFrame, { StatusBar } from '../components/PhoneFrame'
import HarborMap from '../components/HarborMap'
import BoatGlyph from '../components/BoatGlyph'
import { Avatar, Badge, Button, IconButton, LiveDot, Segmented, Stars, cx } from '../components/ui'
import AuthScreen from '../components/AuthScreen'
import { clearSession, readSession, saveSession } from '../auth'
import { boatTypes, dockById, docks, fareFor, inr, distanceKm, recentPlaces } from '../data'

const captain = { name: 'Rajesh Nair', boat: 'KL-07-SB-2231', model: 'Yamaha 25 ft speedboat', rating: 4.9, trips: 3218 }

function Sheet({ children, className }) {
  return (
    <div
      className={cx(
        'animate-sheet-in absolute inset-x-0 bottom-0 z-20 rounded-t-xl bg-surface-lowest px-4 pb-6 pt-2 shadow-[0_-8px_24px_rgba(17,19,23,0.10)]',
        className,
      )}
    >
      <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-outline-variant" />
      {children}
    </div>
  )
}

function DockRow({ icon: Icon = MapPin, title, sub, right, onClick }) {
  return (
    <button onClick={onClick} className="flex w-full items-center gap-3 rounded-md py-3 text-left transition hover:bg-surface-low">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-container">
        <Icon className="size-[18px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-title-md">{title}</span>
        <span className="block truncate text-body-md text-on-surface-variant">{sub}</span>
      </span>
      {right}
    </button>
  )
}

function HomeSheet({ mode, setMode, onSearch, onPick }) {
  return (
    <Sheet>
      <Segmented
        className="w-full"
        value={mode}
        onChange={setMode}
        options={[
          { value: 'ride', label: 'Ride', icon: Timer },
          { value: 'charter', label: 'Charter', icon: Clock },
        ]}
      />
      <button
        onClick={onSearch}
        className="mt-4 flex h-14 w-full items-center gap-3 rounded-md bg-surface-container px-4 text-left"
      >
        <Search className="size-5" strokeWidth={2.5} />
        <span className="flex-1 text-title-lg">{mode === 'ride' ? 'Where to?' : 'Pick a charter dock'}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-surface-lowest px-3 py-1.5 text-label-md">
          <Clock className="size-3.5" /> Now
        </span>
      </button>

      <div className="mt-2 divide-y divide-outline-variant">
        {recentPlaces.map((p, i) => (
          <DockRow
            key={p.dock}
            icon={i === 0 ? Briefcase : Clock}
            title={p.label}
            sub={p.sub}
            onClick={() => onPick(dockById[p.dock])}
            right={<span className="text-label-md text-on-surface-variant tabular">{distanceKm(docks[0], dockById[p.dock])} km</span>}
          />
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-md bg-accent p-4 text-on-accent">
          <BoatGlyph kind="speed" className="h-9 w-12" />
          <p className="mt-2 text-title-md">Speedboat</p>
          <p className="text-label-md opacity-80">5 min away</p>
        </div>
        <div className="rounded-md bg-surface-container p-4">
          <BoatGlyph kind="ferry" className="h-9 w-12" />
          <p className="mt-2 text-title-md">Shuttle</p>
          <p className="text-label-md text-on-surface-variant">from ₹40</p>
        </div>
      </div>
    </Sheet>
  )
}

function SearchScreen({ from, setFrom, onPick, onBack }) {
  const [q, setQ] = useState('')
  const [field, setField] = useState('to')
  const list = docks.filter((d) => d.name.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="animate-sheet-in absolute inset-0 z-30 flex flex-col bg-surface-lowest pt-12">
      <div className="flex items-center gap-2 px-4">
        <IconButton icon={ArrowLeft} label="Back" variant="flat" onClick={onBack} />
        <h2 className="text-title-lg">Plan your ride</h2>
      </div>
      <div className="mx-4 mt-4 flex gap-3 rounded-md border border-outline-variant p-3">
        <div className="flex flex-col items-center pt-3">
          <span className="size-2.5 rounded-full bg-primary" />
          <span className="my-1 w-px flex-1 bg-outline-variant" />
          <span className="size-2.5 bg-primary" />
        </div>
        <div className="flex-1 space-y-2">
          <button
            onClick={() => setField('from')}
            className={cx('flex h-11 w-full items-center rounded-sm px-3 text-left text-body-lg', field === 'from' ? 'bg-surface-container ring-2 ring-primary' : 'bg-surface-low')}
          >
            {from.name}
          </button>
          <input
            autoFocus
            value={q}
            onFocus={() => setField('to')}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Drop dock"
            className={cx('h-11 w-full rounded-sm px-3 text-body-lg outline-none placeholder:text-on-surface-variant', field === 'to' ? 'bg-surface-container ring-2 ring-primary' : 'bg-surface-low')}
          />
        </div>
      </div>
      <p className="mt-5 px-4 text-label-md uppercase text-on-surface-variant">
        {field === 'from' ? 'Choose pickup dock' : 'Docks'}
      </p>
      <div className="no-scrollbar mt-1 flex-1 divide-y divide-outline-variant overflow-y-auto px-4">
        {list.map((d) => (
          <DockRow
            key={d.id}
            title={d.name}
            sub={d.open ? `Open · ${distanceKm(from, d)} km` : 'Closed for maintenance'}
            onClick={() => {
              if (!d.open) return
              if (field === 'from') {
                setFrom(d)
                setField('to')
              } else if (d !== from) onPick(d)
            }}
            right={d.open ? <Badge tone="success" dot>Open</Badge> : <Badge>Closed</Badge>}
          />
        ))}
      </div>
    </div>
  )
}

function ChooseSheet({ mode, from, to, boatId, setBoatId, hours, setHours, onBook }) {
  const options = boatTypes.filter((b) => (mode === 'charter' ? b.perHour || b.id === 'speedboat' : !b.perHour))
  const selected = boatTypes.find((b) => b.id === boatId) ?? options[0]
  const fareOf = (b) => (mode === 'charter' && !b.perHour ? 1800 * hours : fareFor(b, from, to, hours))

  return (
    <Sheet>
      <div className="flex items-baseline justify-between">
        <h2 className="text-title-lg">{mode === 'charter' ? 'Choose a charter' : 'Choose a ride'}</h2>
        <span className="text-label-md text-on-surface-variant tabular">{distanceKm(from, to)} km · {Math.round(distanceKm(from, to) * 4 + 4)} min</span>
      </div>

      {mode === 'charter' && (
        <div className="mt-3 flex items-center justify-between rounded-md bg-surface-container px-4 py-2.5">
          <span className="text-label-lg">Duration</span>
          <div className="flex items-center gap-3">
            <IconButton icon={Minus} label="Less time" variant="surface" className="size-9 shadow-none" onClick={() => setHours(Math.max(1, hours - 1))} />
            <span className="w-12 text-center text-title-md tabular">{hours} hr{hours > 1 ? 's' : ''}</span>
            <IconButton icon={Plus} label="More time" variant="surface" className="size-9 shadow-none" onClick={() => setHours(Math.min(8, hours + 1))} />
          </div>
        </div>
      )}

      <div className="mt-3 space-y-2">
        {options.map((b) => {
          const active = selected.id === b.id
          return (
            <button
              key={b.id}
              onClick={() => setBoatId(b.id)}
              className={cx(
                'flex w-full items-center gap-3 rounded-md border-2 p-3 text-left transition duration-100',
                active ? 'border-primary bg-surface-low' : 'border-transparent hover:bg-surface-low',
              )}
            >
              <BoatGlyph kind={b.emoji} className="h-11 w-16 shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-title-md">
                  {b.name}
                  <span className="inline-flex items-center gap-0.5 text-label-md text-on-surface-variant">
                    <Users className="size-3.5" />{b.seats}
                  </span>
                </span>
                <span className="block text-body-md text-on-surface-variant">
                  {b.eta} min away · {b.tagline}
                </span>
              </span>
              <span className="text-right">
                <span className="block font-display text-title-lg tabular">{inr(fareOf(b))}</span>
                {b.id === 'shuttle' && <span className="text-label-sm text-secondary">Lowest fare</span>}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-outline-variant pt-3">
        <button className="inline-flex items-center gap-2 text-label-lg">
          <CreditCard className="size-[18px]" /> UPI · ****@okaxis
        </button>
        <span className="text-label-md text-on-surface-variant">Life jackets included</span>
      </div>
      <Button size="lg" block className="mt-4" onClick={() => onBook(selected, fareOf(selected))}>
        Book {selected.name.toLowerCase()} · {inr(fareOf(selected))}
      </Button>
    </Sheet>
  )
}

function FindingSheet({ onCancel }) {
  return (
    <Sheet>
      <div className="flex items-center gap-4 py-2">
        <span className="relative inline-flex size-14 items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-accent animate-ping-ring" />
          <span className="relative inline-flex size-14 items-center justify-center rounded-full bg-accent">
            <BoatGlyph kind="speed" className="h-7 w-10" />
          </span>
        </span>
        <div>
          <h2 className="text-title-lg">Finding your captain</h2>
          <p className="text-body-md text-on-surface-variant">Pinging 6 captains near Fort Kochi Dock</p>
        </div>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface-container">
        <div className="animate-indeterminate h-full w-1/3 rounded-full bg-primary" />
      </div>
      <Button variant="outline" block className="mt-5" icon={X} onClick={onCancel}>
        Cancel request
      </Button>
    </Sheet>
  )
}

function CaptainCard({ onRide, booking }) {
  return (
    <>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Avatar name={captain.name} className="size-14 text-title-md" />
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-outline-variant bg-surface-lowest px-1.5 py-0.5"><Stars value={captain.rating} /></span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-title-md">{captain.name}</p>
          <p className="truncate text-body-md text-on-surface-variant">{captain.model}</p>
          <span className="mt-1 inline-block rounded-sm bg-surface-container px-2 py-0.5 text-mono-md">{captain.boat}</span>
        </div>
        <BoatGlyph kind={booking.boat.emoji} className="h-12 w-16" />
      </div>
      {!onRide && (
        <div className="mt-4 flex items-center justify-between rounded-md bg-inverse-surface px-4 py-3 text-inverse-on-surface">
          <span className="text-label-lg">Share code at the dock</span>
          <span className="flex gap-1.5">
            {'4821'.split('').map((d, i) => (
              <span key={i} className="inline-flex size-8 items-center justify-center rounded-sm bg-accent font-mono text-title-md font-bold text-on-accent">{d}</span>
            ))}
          </span>
        </div>
      )}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <Button variant="outline" icon={Phone}>Call</Button>
        <Button variant="outline" icon={MessageSquare}>Chat</Button>
        <Button variant={onRide ? 'danger' : 'outline'} icon={onRide ? ShieldAlert : Share2}>{onRide ? 'SOS' : 'Share'}</Button>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-outline-variant pt-3 text-body-md">
        <span className="text-on-surface-variant">
          {booking.from.short} → {booking.to.short}
        </span>
        <span className="font-display text-title-md tabular">{inr(booking.fare)}</span>
      </div>
    </>
  )
}

function RateSheet({ booking, onDone }) {
  const [stars, setStars] = useState(5)
  return (
    <Sheet>
      <div className="text-center">
        <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-secondary text-on-secondary">
          <Check className="size-7" strokeWidth={3} />
        </span>
        <h2 className="mt-3 text-headline-md">You’ve arrived</h2>
        <p className="text-body-md text-on-surface-variant">{booking.to.name}</p>
      </div>
      <div className="mt-5 rounded-md bg-surface-low p-4">
        <div className="flex justify-between text-body-md"><span className="text-on-surface-variant">Ride fare</span><span className="tabular">{inr(booking.fare - 10)}</span></div>
        <div className="mt-1.5 flex justify-between text-body-md"><span className="text-on-surface-variant">Dock fee</span><span className="tabular">₹10</span></div>
        <div className="mt-3 flex justify-between border-t border-outline-variant pt-3"><span className="text-title-md">Paid via UPI</span><span className="font-display text-title-lg tabular">{inr(booking.fare)}</span></div>
      </div>
      <p className="mt-5 text-center text-label-lg">Rate {captain.name.split(' ')[0]}</p>
      <div className="mt-2 flex justify-center gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} onClick={() => setStars(n)} aria-label={`${n} stars`}>
            <Star className={cx('size-9 transition', n <= stars ? 'fill-accent text-accent' : 'text-outline-variant')} />
          </button>
        ))}
      </div>
      <Button size="lg" block className="mt-5" onClick={onDone}>Done</Button>
    </Sheet>
  )
}

export default function RiderApp() {
  const [session, setSession] = useState(() => readSession('rider'))
  const [menu, setMenu] = useState(false)
  const [step, setStep] = useState('home')
  const [mode, setMode] = useState('ride')
  const [from, setFrom] = useState(docks[0])
  const [to, setTo] = useState(null)
  const [boatId, setBoatId] = useState('speedboat')
  const [hours, setHours] = useState(2)
  const [booking, setBooking] = useState(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (step === 'finding') {
      const t = setTimeout(() => setStep('matched'), 2600)
      return () => clearTimeout(t)
    }
    if (step === 'matched') {
      const t = setTimeout(() => { setProgress(0); setStep('onride') }, 5000)
      return () => clearTimeout(t)
    }
    if (step === 'onride') {
      const t = setInterval(() => setProgress((p) => {
        if (p >= 1) { clearInterval(t); setStep('done'); return 1 }
        return Math.min(1, p + 0.02)
      }), 120)
      return () => clearInterval(t)
    }
  }, [step])

  const approach = useMemo(() => ({ x: from.x + 60, y: from.y - 90 }), [from])

  const reset = () => { setStep('home'); setTo(null); setBooking(null); setProgress(0) }
  const pickDrop = (d) => {
    if (d === from) return
    setTo(d)
    setBoatId(mode === 'charter' ? 'yacht' : 'speedboat')
    setStep('choose')
  }

  const nearby = [
    { id: 'n1', x: 150, y: 400, heading: 30 },
    { id: 'n2', x: 40, y: 380, heading: 120 },
    { id: 'n3', x: 175, y: 520, heading: -40 },
  ]

  const routeTo = step === 'matched' ? from : to
  const routeFrom = step === 'matched' ? approach : from
  const onRide = step === 'onride' || step === 'done'
  const etaMin = Math.max(1, Math.round((1 - progress) * distanceKm(from, to ?? from) * 4))

  const signIn = (next) => {
    saveSession('rider', next)
    setSession(next)
  }
  const signOut = () => {
    clearSession('rider')
    setSession(null)
    setMenu(false)
    reset()
  }

  return (
    <PhoneFrame
      title="Rider app"
      side={
        <div className="mt-4 space-y-3 text-body-md text-on-surface-variant">
          {session ? (
            <>
              <p>Signed in as <b className="text-on-surface">{session.name}</b>.</p>
              <p>Try it: tap <b className="text-on-surface">Where to?</b>, pick a dock, choose a boat and book.</p>
              <p>Switch to <b className="text-on-surface">Charter</b> for hourly yachts and private boats.</p>
              {step !== 'home' && <Button variant="outline" size="sm" onClick={reset}>Restart flow</Button>}
              <Button variant="outline" size="sm" onClick={signOut}>Sign out</Button>
            </>
          ) : (
            <p>Sign in with any password of 4+ characters, or use OTP <b className="text-on-surface">1234</b>.</p>
          )}
        </div>
      }
    >
      <StatusBar light={!session} />
      {!session ? (
        <AuthScreen role="rider" onSignedIn={signIn} />
      ) : (
      <>
      <div className="absolute inset-0">
        <HarborMap
          from={routeFrom}
          to={routeTo}
          showRoute={step !== 'home'}
          routeProgress={onRide ? progress : step === 'matched' ? 0.35 : undefined}
          boats={step === 'home' || step === 'finding' ? nearby : []}
          rider={step === 'home' || step === 'search' ? { x: from.x + 20, y: from.y + 18 } : undefined}
          onDockClick={step === 'home' ? pickDrop : undefined}
          dim={step !== 'home'}
          highlightDocks={step === 'matched' ? [from.id] : []}
          focus={
            step === 'home' || step === 'search'
              ? [from, dockById.wil, dockById.mtc, ...nearby]
              : step === 'matched'
                ? [approach, from]
                : [from, to ?? from]
          }
          insetTop={0.1}
          insetBottom={{ home: 0.58, search: 0.58, choose: 0.64, finding: 0.3, matched: 0.5, onride: 0.45, done: 0.66 }[step]}
        />
      </div>

      <div className="absolute inset-x-4 top-12 z-10 flex items-center justify-between">
        {step === 'home' ? (
          <IconButton icon={Menu} label="Menu" onClick={() => setMenu(true)} />
        ) : (
          <IconButton icon={ArrowLeft} label="Back" onClick={step === 'choose' ? reset : step === 'done' ? reset : undefined} />
        )}
        {step === 'home' && (
          <span className="inline-flex items-center gap-2 rounded-full bg-surface-lowest px-4 py-2.5 shadow-float">
            <LiveDot /> <span className="text-label-lg">{from.short}</span>
          </span>
        )}
        {(step === 'matched' || step === 'onride') && (
          <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-on-primary shadow-float">
            <span className="text-label-lg tabular">
              {step === 'matched' ? 'Captain 3 min away' : `${etaMin} min to ${to.short}`}
            </span>
          </span>
        )}
        <IconButton icon={step === 'home' ? LocateFixed : Home} label={step === 'home' ? 'Recenter' : 'Home'} onClick={step === 'home' ? undefined : reset} />
      </div>

      {step === 'home' && (
        <HomeSheet mode={mode} setMode={setMode} onSearch={() => setStep('search')} onPick={pickDrop} />
      )}
      {step === 'search' && (
        <SearchScreen from={from} setFrom={setFrom} onPick={pickDrop} onBack={() => setStep('home')} />
      )}
      {step === 'choose' && to && (
        <ChooseSheet
          mode={mode}
          from={from}
          to={to}
          boatId={boatId}
          setBoatId={setBoatId}
          hours={hours}
          setHours={setHours}
          onBook={(boat, fare) => { setBooking({ boat, fare, from, to }); setStep('finding') }}
        />
      )}
      {step === 'finding' && <FindingSheet onCancel={() => setStep('choose')} />}
      {(step === 'matched' || step === 'onride') && booking && (
        <Sheet>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-title-lg">{step === 'matched' ? 'Captain is on the way' : 'Enjoy the ride'}</h2>
            <Badge tone={step === 'matched' ? 'accent' : 'success'} dot>
              {step === 'matched' ? 'Arriving' : 'On trip'}
            </Badge>
          </div>
          {step === 'onride' && (
            <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-surface-container">
              <div className="h-full rounded-full bg-secondary transition-[width] duration-100" style={{ width: `${progress * 100}%` }} />
            </div>
          )}
          <CaptainCard booking={booking} onRide={step === 'onride'} />
        </Sheet>
      )}
      {step === 'done' && booking && <RateSheet booking={booking} onDone={reset} />}
      {menu && (
        <div className="absolute inset-0 z-40 bg-black/40" onClick={() => setMenu(false)}>
          <div className="absolute inset-y-0 left-0 w-64 bg-surface-lowest p-5 pt-16 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <p className="text-title-lg">{session.name}</p>
            <p className="text-body-md text-on-surface-variant">{session.id}</p>
            <Button variant="outline" block className="mt-6" onClick={signOut}>Sign out</Button>
          </div>
        </div>
      )}
      </>
      )}
    </PhoneFrame>
  )
}
