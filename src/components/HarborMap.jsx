import { useEffect, useRef, useState } from 'react'
import { docks as allDocks } from '../data'
import { cx } from './ui'

function control(a, b) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const dx = b.x - a.x
  const dy = b.y - a.y
  return { x: mx - dy * 0.25, y: my + dx * 0.25 }
}

export function routePath(a, b) {
  const c = control(a, b)
  return `M${a.x},${a.y} Q${c.x},${c.y} ${b.x},${b.y}`
}

export function pointOnRoute(a, b, t) {
  const c = control(a, b)
  const u = 1 - t
  return {
    x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
    y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
  }
}

// Fits `points` into the part of the viewport not covered by overlays.
function frameBox(points, aspect, insetTop, insetBottom) {
  const pad = 55
  const xs = points.map((p) => p.x)
  const ys = points.map((p) => p.y)
  const minX = Math.min(...xs) - pad
  const maxX = Math.max(...xs) + pad
  const minY = Math.min(...ys) - pad - 15
  const maxY = Math.max(...ys) + pad
  const f = Math.max(0.2, 1 - insetTop - insetBottom)
  const vw = Math.max(maxX - minX, ((maxY - minY) * aspect) / f, 240)
  const vh = vw / aspect
  const cx = (minX + maxX) / 2
  const cy = (minY + maxY) / 2
  return `${cx - vw / 2} ${cy - (insetTop + f / 2) * vh} ${vw} ${vh}`
}

function BoatMarker({ x, y, tone = 'dark', heading = 0, pulse }) {
  const fill = tone === 'accent' ? '#FFD400' : tone === 'muted' ? '#9CA3AF' : '#111317'
  const ink = tone === 'accent' ? '#111317' : '#FFFFFF'
  return (
    <g transform={`translate(${x} ${y})`}>
      {pulse && (
        <circle r="18" fill="#FFD400" opacity="0.35" className="animate-ping-ring" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
      )}
      <circle r="13" fill={fill} stroke="#fff" strokeWidth="2.5" />
      <g transform={`rotate(${heading})`}>
        <path d="M0,-7 L4.5,3 L0,1.2 L-4.5,3 Z" fill={ink} />
      </g>
    </g>
  )
}

const land = 'var(--c-land)'
const shore = 'var(--c-outline-variant)'

export default function HarborMap({
  className,
  from,
  to,
  showRoute = true,
  routeProgress,
  boats = [],
  onDockClick,
  highlightDocks = [],
  dim,
  rider,
  focus,
  insetTop = 0,
  insetBottom = 0,
}) {
  const ref = useRef(null)
  const [aspect, setAspect] = useState(0.45)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width && height) setAspect(width / height)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const live = routeProgress != null && from && to ? pointOnRoute(from, to, routeProgress) : null
  const viewBox = frameBox(focus?.length ? focus : allDocks, aspect, insetTop, insetBottom)

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      className={cx('block h-full w-full select-none', className)}
    >
      <defs>
        <pattern id="waves" width="28" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 7 Q7 3 14 7 T28 7" fill="none" stroke="var(--c-water-deep)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect x="-2000" y="-2000" width="4400" height="4600" fill="var(--c-water)" />
      <rect x="-2000" y="-2000" width="4400" height="4600" fill="url(#waves)" opacity="0.7" />

      {/* Mainland (east) */}
      <path
        d="M340,-2000 L2400,-2000 L2400,2600 L360,2600 L360,1100 C385,900 345,760 360,640 C352,560 372,500 360,430 C350,370 380,320 365,270 C352,225 372,170 352,110 C342,70 352,30 340,0 C325,-150 360,-300 340,-500 Z"
        fill={land}
        stroke={shore}
      />
      {/* Vypin (north-west) */}
      <path
        d="M-2000,-2000 L120,-2000 L120,-500 C105,-300 140,-150 120,0 C110,40 130,90 115,140 C104,180 70,210 40,260 C25,285 10,300 0,310 C-120,335 -300,270 -520,300 C-800,340 -1200,280 -2000,300 Z"
        fill={land}
        stroke={shore}
      />
      {/* Fort Kochi / Mattancherry (south-west) */}
      <path
        d="M-2000,450 C-1200,470 -800,400 -520,440 C-300,470 -120,400 0,420 C30,430 60,440 85,470 C105,500 130,520 150,560 C165,590 160,620 170,640 C185,760 140,900 175,1100 L170,2600 L-2000,2600 Z"
        fill={land}
        stroke={shore}
      />
      {/* Bolgatty island */}
      <path d="M228,96 C250,80 285,88 292,110 C298,135 272,150 248,146 C226,142 214,114 228,96 Z" fill={land} stroke={shore} />
      {/* Willingdon island */}
      <path d="M170,395 C200,370 260,380 268,410 C276,445 240,470 205,462 C172,455 150,420 170,395 Z" fill={land} stroke={shore} />

      {/* Shuttle lanes */}
      <g stroke="var(--c-outline)" strokeWidth="1" strokeDasharray="2 5" fill="none" opacity="0.5">
        <path d={routePath(allDocks[0], allDocks[1])} />
        <path d={routePath(allDocks[2], allDocks[1])} />
        <path d={routePath(allDocks[3], allDocks[1])} />
        <path d={routePath(allDocks[5], allDocks[1])} />
      </g>

      {showRoute && from && to && from !== to && (
        <g fill="none" strokeLinecap="round">
          <path d={routePath(from, to)} stroke="#111317" strokeWidth="7" opacity="0.9" />
          <path d={routePath(from, to)} stroke="#FFD400" strokeWidth="3.5" className="route-flow" />
        </g>
      )}

      {allDocks.map((d) => {
        const isEnd = d === from || d === to
        const isHi = highlightDocks.includes(d.id)
        return (
          <g
            key={d.id}
            transform={`translate(${d.x} ${d.y})`}
            onClick={onDockClick ? () => onDockClick(d) : undefined}
            className={onDockClick ? 'cursor-pointer' : undefined}
            opacity={dim && !isEnd && !isHi ? 0.45 : 1}
          >
            {isEnd ? (
              <>
                <rect x="-9" y="-9" width="18" height="18" rx={d === from ? 9 : 3} fill="#111317" />
                <rect x="-3.5" y="-3.5" width="7" height="7" rx={d === from ? 3.5 : 1} fill="#FFD400" />
              </>
            ) : (
              <circle r="7" fill="var(--c-surface-lowest)" stroke={d.open ? '#007A5A' : '#9CA3AF'} strokeWidth="3" />
            )}
            <g transform="translate(0 -16)">
              <rect
                x={-(d.short.length * 3.4 + 8)}
                y="-11"
                width={d.short.length * 6.8 + 16}
                height="18"
                rx="9"
                fill={isEnd ? '#111317' : 'var(--c-surface-lowest)'}
                stroke={isEnd ? 'none' : 'var(--c-outline-variant)'}
              />
              <text
                y="2"
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fontFamily="Instrument Sans, sans-serif"
                fill={isEnd ? '#FFFFFF' : 'var(--c-on-surface)'}
              >
                {d.short}
              </text>
            </g>
          </g>
        )
      })}

      {boats.map((b) => (
        <BoatMarker key={b.id} x={b.x} y={b.y} tone={b.tone} heading={b.heading ?? 0} />
      ))}

      {live && <BoatMarker x={live.x} y={live.y} tone="accent" heading={45} pulse />}

      {rider && (
        <g transform={`translate(${rider.x} ${rider.y})`}>
          <circle r="22" fill="#2563EB" opacity="0.15" />
          <circle r="7" fill="#2563EB" stroke="#fff" strokeWidth="3" />
        </g>
      )}
    </svg>
  )
}
