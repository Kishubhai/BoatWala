import { useEffect, useState } from 'react'
import {
  BadgeCheck, Bell, ChevronRight, FileText, Home, LifeBuoy, MapPin, Navigation, Phone,
  Power, Settings, Ship, User, Wallet, X,
} from 'lucide-react'
import PhoneFrame, { StatusBar } from '../components/PhoneFrame'
import HarborMap from '../components/HarborMap'
import { Avatar, Badge, Button, Card, IconButton, LiveDot, Stars, cx } from '../components/ui'
import AuthScreen from '../components/AuthScreen'
import { clearSession, readSession, saveSession } from '../auth'
import { dockById, inr, distanceKm } from '../data'

const me = { name: 'Rajesh Nair', id: 'C-1042', boat: 'KL-07-SB-2231', model: 'Yamaha 25 ft speedboat', rating: 4.9 }
const myPos = { x: 150, y: 330 }

const request = {
  id: 'BW-8F21K',
  rider: 'Ananya S.',
  riderRating: 4.8,
  from: dockById.fkc,
  to: dockById.ekm,
  fare: 520,
  type: 'Speedboat',
  pickupMin: 3,
  seats: 2,
}

const week = [
  { d: 'Mon', v: 2140 }, { d: 'Tue', v: 2860 }, { d: 'Wed', v: 1720 }, { d: 'Thu', v: 3310 },
  { d: 'Fri', v: 2980 }, { d: 'Sat', v: 4120 }, { d: 'Sun', v: 3460 },
]

const pastTrips = [
  { id: 'BW-8F1T7', route: 'Bolgatty → Fort Kochi', time: '16:08', fare: 610 },
  { id: 'BW-8F0QA', route: 'Ernakulam → Vypin', time: '14:52', fare: 380 },
  { id: 'BW-8F0K1', route: 'Fort Kochi → Bolgatty', time: '13:30', fare: 590 },
  { id: 'BW-8F05Z', route: 'Mattancherry → Ernakulam', time: '11:45', fare: 470 },
]

function CountdownRing({ seconds, total }) {
  const r = 22
  const c = 2 * Math.PI * r
  return (
    <span className="relative inline-flex size-14 items-center justify-center">
      <svg viewBox="0 0 52 52" className="absolute inset-0 -rotate-90">
        <circle cx="26" cy="26" r={r} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="4" />
        <circle
          cx="26" cy="26" r={r} fill="none" stroke="#FFD400" strokeWidth="4" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - seconds / total)}
          className="transition-[stroke-dashoffset] duration-1000 ease-linear"
        />
      </svg>
      <span className="font-display text-title-lg tabular text-white">{seconds}</span>
    </span>
  )
}

function RequestCard({ onAccept, onDecline }) {
  const total = 15
  const [left, setLeft] = useState(total)
  useEffect(() => {
    if (left <= 0) { onDecline(); return }
    const t = setTimeout(() => setLeft(left - 1), 1000)
    return () => clearTimeout(t)
  }, [left, onDecline])

  return (
    <div className="animate-sheet-in absolute inset-x-3 bottom-[84px] z-20 rounded-xl bg-[#111317] p-4 text-white shadow-2xl">
      <div className="flex items-center justify-between">
        <div>
          <Badge tone="accent">New ride · {request.type}</Badge>
          <p className="mt-2 font-display text-display-mobile tabular">{inr(request.fare)}</p>
          <p className="text-body-md text-white/60 tabular">
            {distanceKm(request.from, request.to)} km trip · {request.seats} riders
          </p>
        </div>
        <CountdownRing seconds={left} total={total} />
      </div>

      <div className="mt-4 flex gap-3">
        <div className="flex flex-col items-center pt-1.5">
          <span className="size-2.5 rounded-full bg-accent" />
          <span className="my-1 w-px flex-1 bg-white/25" />
          <span className="size-2.5 bg-white" />
        </div>
        <div className="flex-1 space-y-3">
          <div>
            <p className="text-label-md text-white/60 tabular">Pickup · {request.pickupMin} min away</p>
            <p className="text-title-md">{request.from.name}</p>
          </div>
          <div>
            <p className="text-label-md text-white/60">Drop</p>
            <p className="text-title-md">{request.to.name}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-[auto_1fr] gap-2">
        <button
          onClick={onDecline}
          aria-label="Decline"
          className="inline-flex size-14 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
        >
          <X className="size-6" />
        </button>
        <Button size="lg" onClick={onAccept}>Accept ride</Button>
      </div>
    </div>
  )
}

function TripSheet({ phase, setPhase, onComplete }) {
  const [otp, setOtp] = useState('')
  const toPickup = phase === 'pickup'
  const dock = toPickup ? request.from : request.to

  return (
    <div className="animate-sheet-in absolute inset-x-0 bottom-[68px] z-20 rounded-t-xl bg-surface-lowest px-4 pb-4 pt-4 shadow-[0_-8px_24px_rgba(17,19,23,0.10)]">
      <div className="flex items-center justify-between">
        <Badge tone={toPickup ? 'accent' : phase === 'otp' ? 'dark' : 'success'} dot>
          {toPickup ? 'Heading to pickup' : phase === 'otp' ? 'At pickup dock' : 'On trip'}
        </Badge>
        <span className="text-mono-md text-on-surface-variant">{request.id}</span>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <Avatar name={request.rider} />
        <div className="flex-1">
          <p className="text-title-md">{request.rider}</p>
          <Stars value={request.riderRating} />
        </div>
        <IconButton icon={Phone} label="Call rider" variant="flat" />
        <IconButton icon={Navigation} label="Navigate" variant="dark" />
      </div>

      <div className="mt-3 flex items-center gap-3 rounded-md bg-surface-low p-3">
        <MapPin className="size-5 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-label-md text-on-surface-variant">{toPickup || phase === 'otp' ? 'Pickup' : 'Drop'}</p>
          <p className="truncate text-title-md">{dock.name}</p>
        </div>
        <span className="font-display text-title-lg tabular">{inr(request.fare)}</span>
      </div>

      {phase === 'otp' && (
        <div className="mt-3">
          <p className="text-label-lg">Enter rider’s 4-digit code</p>
          <input
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
            inputMode="numeric"
            placeholder="• • • •"
            className="mt-2 h-14 w-full rounded-md bg-surface-container text-center font-mono text-headline-md tracking-[0.6em] outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="mt-1.5 text-label-md text-on-surface-variant">Demo code: 4821</p>
        </div>
      )}

      <div className="mt-4">
        {toPickup && <Button size="lg" variant="dark" block onClick={() => setPhase('otp')}>Arrived at dock</Button>}
        {phase === 'otp' && (
          <Button size="lg" block disabled={otp.length < 4} onClick={() => setPhase('trip')}>Start trip</Button>
        )}
        {phase === 'trip' && <Button size="lg" variant="success" block onClick={onComplete}>Complete trip</Button>}
      </div>
    </div>
  )
}

function HomeTab({ online, setOnline, earnings, setEarnings, trips, setTrips }) {
  const [state, setState] = useState('idle')
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const onTrip = ['pickup', 'otp', 'trip'].includes(state)

  useEffect(() => {
    if (online && state === 'idle') {
      const t = setTimeout(() => setState('request'), 3000)
      return () => clearTimeout(t)
    }
    if (!online) setState('idle')
  }, [online, state])

  useEffect(() => {
    if (state !== 'trip') return
    const t = setInterval(() => setProgress((p) => Math.min(1, p + 0.01)), 100)
    return () => clearInterval(t)
  }, [state])

  return (
    <>
      <div className="absolute inset-0">
        <HarborMap
          from={!onTrip && state !== 'request' ? undefined : state === 'pickup' || state === 'otp' ? myPos : request.from}
          to={!onTrip && state !== 'request' ? undefined : state === 'pickup' || state === 'otp' ? request.from : request.to}
          routeProgress={state === 'trip' ? progress : undefined}
          boats={state === 'trip' ? [] : [{ id: 'me', x: myPos.x, y: myPos.y, tone: online ? 'accent' : 'muted', heading: 140 }]}
          dim={onTrip}
          focus={
            onTrip || state === 'request'
              ? [myPos, request.from, request.to]
              : [myPos, dockById.wil, dockById.fkc, dockById.vyp]
          }
          insetTop={0.1}
          insetBottom={state === 'request' ? 0.5 : onTrip ? (state === 'otp' ? 0.58 : 0.45) : online ? 0.22 : 0.42}
        />
      </div>

      <div className="absolute inset-x-4 top-12 z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-surface-lowest py-1.5 pl-1.5 pr-4 shadow-float">
          <Avatar name={me.name} className="size-8 text-label-md" />
          <span className="text-label-lg tabular">{inr(earnings)}</span>
        </span>
        <IconButton icon={Bell} label="Notifications" />
      </div>

      {!onTrip && state !== 'request' && !done && (
        <div className="animate-sheet-in absolute inset-x-0 bottom-[68px] z-20 rounded-t-xl bg-surface-lowest px-4 pb-4 pt-4 shadow-[0_-8px_24px_rgba(17,19,23,0.10)]">
          {online ? (
            <div className="flex items-center gap-3">
              <LiveDot />
              <div className="flex-1">
                <p className="text-title-md">You’re online</p>
                <p className="text-body-md text-on-surface-variant">Looking for rides near Willingdon</p>
              </div>
              <Button variant="outline" size="sm" icon={Power} onClick={() => setOnline(false)}>Go offline</Button>
            </div>
          ) : (
            <>
              <p className="text-title-lg">You’re offline</p>
              <p className="text-body-md text-on-surface-variant">Go online to start getting ride requests.</p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                {[
                  ['Trips', trips],
                  ['Online', '5.2 hr'],
                  ['Rating', me.rating.toFixed(1)],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-md bg-surface-low py-2.5">
                    <p className="font-display text-title-lg tabular">{v}</p>
                    <p className="text-label-md text-on-surface-variant">{k}</p>
                  </div>
                ))}
              </div>
              <Button size="lg" block className="mt-4" icon={Power} onClick={() => setOnline(true)}>Go online</Button>
            </>
          )}
        </div>
      )}

      {state === 'request' && (
        <RequestCard onAccept={() => setState('pickup')} onDecline={() => setState('idle')} />
      )}

      {onTrip && (
        <TripSheet
          phase={state}
          setPhase={(p) => { setProgress(0); setState(p) }}
          onComplete={() => {
            setEarnings(earnings + request.fare)
            setTrips(trips + 1)
            setDone(true)
            setState('idle')
          }}
        />
      )}

      {done && (
        <div className="animate-sheet-in absolute inset-x-0 bottom-[68px] z-20 rounded-t-xl bg-surface-lowest px-4 pb-4 pt-5 text-center shadow-[0_-8px_24px_rgba(17,19,23,0.10)]">
          <p className="text-label-lg text-on-surface-variant">Trip complete · rider paid via UPI</p>
          <p className="mt-1 font-display text-display-mobile tabular">+{inr(request.fare)}</p>
          <Button size="lg" block className="mt-4" onClick={() => setDone(false)}>Find next ride</Button>
        </div>
      )}
    </>
  )
}

function EarningsTab({ earnings, trips }) {
  const max = Math.max(...week.map((w) => w.v), earnings)
  return (
    <div className="no-scrollbar absolute inset-0 overflow-y-auto bg-background px-4 pb-24 pt-14">
      <h2 className="text-headline-md">Earnings</h2>
      <div className="mt-4 rounded-lg bg-[#111317] p-5 text-white">
        <p className="text-label-md text-white/60">Today</p>
        <p className="mt-1 font-display text-display-lg max-sm:text-display-mobile tabular">{inr(earnings)}</p>
        <div className="mt-4 flex gap-6 text-body-md text-white/70">
          <span><b className="text-white tabular">{trips}</b> trips</span>
          <span><b className="text-white">5.2</b> hrs online</span>
          <span><b className="text-accent">+₹150</b> bonus</span>
        </div>
      </div>

      <Card className="mt-4 p-4">
        <div className="flex items-baseline justify-between">
          <p className="text-title-md">This week</p>
          <p className="font-display text-title-lg tabular">{inr(week.reduce((s, w) => s + w.v, 0))}</p>
        </div>
        <div className="mt-4 flex h-32 items-end gap-2">
          {week.map((w, i) => (
            <div key={w.d} className="flex flex-1 flex-col items-center gap-1.5">
              <div
                className={cx('w-full rounded-t-sm', i === week.length - 1 ? 'bg-accent' : 'bg-surface-highest')}
                style={{ height: `${(w.v / max) * 100}%` }}
              />
              <span className="text-label-sm text-on-surface-variant">{w.d}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="mt-4 divide-y divide-outline-variant">
        <p className="px-4 py-3 text-title-md">Recent trips</p>
        {pastTrips.map((t) => (
          <div key={t.id} className="flex items-center gap-3 px-4 py-3">
            <div className="flex-1">
              <p className="text-label-lg">{t.route}</p>
              <p className="text-mono-md text-on-surface-variant">{t.id} · {t.time}</p>
            </div>
            <span className="font-display text-title-md tabular">{inr(t.fare)}</span>
          </div>
        ))}
      </Card>

      <Button variant="dark" block size="lg" className="mt-4" icon={Wallet}>Cash out to bank</Button>
    </div>
  )
}

function ProfileTab({ onSignOut }) {
  const rows = [
    { icon: Ship, label: 'Boat details', sub: `${me.boat} · ${me.model}` },
    { icon: FileText, label: 'Licence & documents', sub: 'Master’s licence verified', ok: true },
    { icon: LifeBuoy, label: 'Safety equipment', sub: '8 life jackets · checked today', ok: true },
    { icon: Settings, label: 'Preferences', sub: 'Ride types, docks, alerts' },
  ]
  return (
    <div className="no-scrollbar absolute inset-0 overflow-y-auto bg-background px-4 pb-24 pt-14">
      <div className="flex items-center gap-4">
        <Avatar name={me.name} className="size-16 text-title-lg" />
        <div>
          <p className="flex items-center gap-1.5 text-headline-md">
            {me.name} <BadgeCheck className="size-5 text-secondary" />
          </p>
          <p className="text-mono-md text-on-surface-variant">{me.id}</p>
          <div className="mt-1"><Stars value={me.rating} /></div>
        </div>
      </div>
      <Card className="mt-5 divide-y divide-outline-variant">
        {rows.map(({ icon: Icon, label, sub, ok }) => (
          <button key={label} className="flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-surface-low">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-surface-container"><Icon className="size-5" /></span>
            <span className="flex-1">
              <span className="block text-title-md">{label}</span>
              <span className="block text-body-md text-on-surface-variant">{sub}</span>
            </span>
            {ok ? <Badge tone="success">Verified</Badge> : <ChevronRight className="size-5 text-on-surface-variant" />}
          </button>
        ))}
      </Card>
      <Button variant="outline" block className="mt-4" onClick={onSignOut}>Sign out</Button>
    </div>
  )
}

export default function CaptainApp() {
  const [session, setSession] = useState(() => readSession('captain'))
  const [tab, setTab] = useState('home')
  const [online, setOnline] = useState(false)
  const [earnings, setEarnings] = useState(2340)
  const [trips, setTrips] = useState(6)

  const nav = [
    { value: 'home', label: 'Home', icon: Home },
    { value: 'earnings', label: 'Earnings', icon: Wallet },
    { value: 'profile', label: 'Profile', icon: User },
  ]

  const signIn = (next) => {
    saveSession('captain', next)
    setSession(next)
  }
  const signOut = () => {
    clearSession('captain')
    setSession(null)
    setOnline(false)
    setTab('home')
  }

  return (
    <PhoneFrame
      title="Captain app"
      side={
        <div className="mt-4 space-y-3 text-body-md text-on-surface-variant">
          {session ? (
            <>
              <p>Signed in as <b className="text-on-surface">{session.name}</b>.</p>
              <p>Tap <b className="text-on-surface">Go online</b>. A ride request arrives in a few seconds with a 15-second timer.</p>
              <p>Accept it, mark arrival, enter code <span className="text-mono-md text-on-surface">4821</span>, then complete the trip.</p>
              <Button variant="outline" size="sm" onClick={signOut}>Sign out</Button>
            </>
          ) : (
            <p>Sign in with any passcode of 4+ characters, or use OTP <b className="text-on-surface">1234</b>.</p>
          )}
        </div>
      }
    >
      <StatusBar light={!session} />
      {!session ? (
        <AuthScreen role="captain" onSignedIn={signIn} />
      ) : (
      <>
      {tab === 'home' && (
        <HomeTab
          online={online} setOnline={setOnline}
          earnings={earnings} setEarnings={setEarnings}
          trips={trips} setTrips={setTrips}
        />
      )}
      {tab === 'earnings' && <EarningsTab earnings={earnings} trips={trips} />}
      {tab === 'profile' && <ProfileTab onSignOut={signOut} />}

      <nav className="absolute inset-x-0 bottom-0 z-30 flex h-[68px] border-t border-outline-variant bg-surface-lowest px-2">
        {nav.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            onClick={() => setTab(value)}
            className={cx(
              'flex flex-1 flex-col items-center justify-center gap-1 text-label-sm transition',
              tab === value ? 'text-on-surface' : 'text-on-surface-variant',
            )}
          >
            <span className={cx('inline-flex h-7 w-14 items-center justify-center rounded-full', tab === value && 'bg-accent text-on-accent')}>
              <Icon className="size-5" strokeWidth={2.25} />
            </span>
            {label}
          </button>
        ))}
      </nav>
      </>
      )}
    </PhoneFrame>
  )
}
