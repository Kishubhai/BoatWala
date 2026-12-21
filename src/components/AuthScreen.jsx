import { useState } from 'react'
import { BadgeCheck, Eye, EyeOff, Mail, MessageSquare } from 'lucide-react'
import { Button, Segmented, cx } from './ui'

const copy = {
  rider: {
    brand: 'BoatWala',
    badge: 'Rider App',
    badgeClass: 'bg-accent text-on-accent',
    title: 'Catch your boat in minutes',
    subtitle: 'Instant water taxis, shared ferries, and hourly charters.',
    signInTab: 'Sign In',
    altTab: 'Create Account',
    idLabel: 'Mobile number or email',
    idPlaceholder: '98204 51120',
    secretLabel: 'Password or PIN',
    secretAction: 'Use OTP instead',
    submit: 'Sign In to BoatWala',
    altSubmit: 'Create account',
    defaultId: '98204 51120',
  },
  captain: {
    brand: 'BoatWala Captain',
    badge: 'Partner Portal',
    badgeClass: 'bg-secondary text-on-secondary',
    title: 'Go online & earn on the water',
    subtitle: 'Sign in to accept instant dock rides, charters, and ferry slots.',
    signInTab: 'Captain Sign In',
    altTab: 'Register Boat',
    idLabel: 'Registered mobile or Captain ID',
    idPlaceholder: '98192 44018',
    secretLabel: 'Passcode',
    secretAction: 'Forgot passcode?',
    submit: 'Sign In & Go Online',
    altSubmit: 'Register boat',
    defaultId: '98192 44018',
  },
}

function Field({ label, action, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center justify-between text-label-lg">
        {label}
        {action}
      </span>
      {children}
    </label>
  )
}

const inputClass =
  'h-11 w-full rounded-md border border-outline-variant bg-surface-lowest px-3 text-body-lg outline-none placeholder:text-on-surface-variant focus:border-on-surface'

export default function AuthScreen({ role, onSignedIn }) {
  const t = copy[role]
  const [mode, setMode] = useState('signin')
  const [id, setId] = useState(t.defaultId)
  const [secret, setSecret] = useState('')
  const [name, setName] = useState('')
  const [boat, setBoat] = useState('')
  const [show, setShow] = useState(false)
  const [otpMode, setOtpMode] = useState(false)
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [error, setError] = useState('')

  const digits = id.replace(/\D/g, '')
  const looksLikePhone = !id.includes('@') && !/^c-/i.test(id.trim())

  const finish = (session) => {
    setError('')
    onSignedIn(session)
  }

  const submitSignIn = (e) => {
    e.preventDefault()
    if (otpMode) {
      if (!otpSent) {
        if (digits.length < 10 && !id.includes('@') && !/^c-/i.test(id.trim())) {
          setError('Enter a valid mobile number, email or Captain ID.')
          return
        }
        setOtpSent(true)
        setError('')
        return
      }
      if (otp !== '1234') {
        setError('Wrong code. Demo OTP is 1234.')
        return
      }
      finish({ name: role === 'captain' ? 'Rajesh Nair' : 'Ananya S.', id: id.trim(), method: 'otp' })
      return
    }
    if (!id.trim()) {
      setError('Enter your mobile number or email.')
      return
    }
    if (secret.trim().length < 4) {
      setError(role === 'captain' ? 'Enter your 4-digit passcode.' : 'Enter a password or PIN of at least 4 characters.')
      return
    }
    finish({
      name: role === 'captain' ? 'Rajesh Nair' : 'Ananya S.',
      id: id.trim(),
      method: 'password',
    })
  }

  const submitAlt = (e) => {
    e.preventDefault()
    if (!name.trim() || digits.length < 10 || secret.trim().length < 4 || (role === 'captain' && !boat.trim())) {
      setError('Fill in every field. Mobile needs 10 digits and the password needs 4 characters.')
      return
    }
    finish({ name: name.trim(), id: id.trim(), boat: boat.trim(), method: 'register' })
  }

  return (
    <div className="absolute inset-0 flex flex-col bg-[#111317] text-white">
      <div className="px-5 pb-6 pt-12">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2">
            <span className="inline-flex size-9 items-center justify-center rounded-md bg-accent">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="#111317" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 15h18l-3 5H6z" />
                <path d="M8 15V8l6-4v11" />
                <path d="M2 21c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1" />
              </svg>
            </span>
            <span className="font-display text-title-lg">{t.brand}</span>
          </span>
          <span className={cx('rounded-full px-2.5 py-1 text-label-sm', t.badgeClass)}>{t.badge}</span>
        </div>
        <h1 className="mt-4 max-w-[17rem] font-display text-[26px] font-extrabold leading-8 tracking-tight">{t.title}</h1>
        <p className="mt-1.5 text-body-md text-white/65">{t.subtitle}</p>
      </div>

      <div className="no-scrollbar -mt-3 flex-1 overflow-y-auto rounded-t-[28px] bg-surface-lowest px-5 pb-5 pt-4 text-on-surface">
        <Segmented
          className="w-full"
          value={mode}
          onChange={(v) => { setMode(v); setError(''); setOtpMode(false); setOtpSent(false) }}
          options={[
            { value: 'signin', label: t.signInTab },
            { value: 'alt', label: t.altTab },
          ]}
        />

        {mode === 'signin' ? (
          <form className="mt-4 space-y-3" onSubmit={submitSignIn}>
            <Field label={t.idLabel}>
              <div className="flex gap-2">
                {looksLikePhone && (
                  <span className="inline-flex h-11 items-center rounded-md border border-outline-variant px-3 text-label-lg">+91</span>
                )}
                <input
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  placeholder={t.idPlaceholder}
                  className={inputClass}
                  autoComplete="username"
                />
              </div>
            </Field>

            {otpMode ? (
              <Field label={otpSent ? 'Enter OTP' : 'We’ll send a one-time code'}>
                {otpSent ? (
                  <input
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    inputMode="numeric"
                    placeholder="• • • •"
                    className={cx(inputClass, 'text-center font-mono tracking-[0.5em]')}
                  />
                ) : (
                  <p className="text-body-md text-on-surface-variant">Tap the button to send a demo code to {id || 'your number'}.</p>
                )}
                {otpSent && <p className="mt-1.5 text-label-md text-on-surface-variant">Demo OTP: 1234</p>}
              </Field>
            ) : (
              <Field
                label={t.secretLabel}
                action={
                  <button
                    type="button"
                    className="text-label-md text-secondary"
                    onClick={() => { setOtpMode(true); setError('') }}
                  >
                    {t.secretAction}
                  </button>
                }
              >
                <div className="relative">
                  <input
                    type={show ? 'text' : 'password'}
                    value={secret}
                    onChange={(e) => setSecret(e.target.value)}
                    placeholder="••••••••"
                    className={cx(inputClass, 'pr-11')}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    aria-label={show ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
                    onClick={() => setShow(!show)}
                  >
                    {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                  </button>
                </div>
              </Field>
            )}

            {role === 'captain' && !otpMode && (
              <div className="flex items-center gap-3 rounded-md bg-surface-low px-3 py-3">
                <BadgeCheck className="size-5 shrink-0 text-secondary" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-label-lg">Yamaha 25 ft · KL-07-SB-2231</p>
                  <p className="text-label-md text-on-surface-variant">Harbor permit verified</p>
                </div>
                <span className="text-label-md text-secondary">Ready</span>
              </div>
            )}

            {error && <p className="text-label-md text-error">{error}</p>}

            <Button type="submit" size="lg" block>
              {otpMode ? (otpSent ? 'Verify OTP' : 'Send OTP') : t.submit}
            </Button>

            {role === 'rider' && !otpMode && (
              <>
                <div className="flex items-center gap-3 text-label-md text-on-surface-variant">
                  <span className="h-px flex-1 bg-outline-variant" />
                  or continue with
                  <span className="h-px flex-1 bg-outline-variant" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    icon={Mail}
                    onClick={() => finish({ name: 'Ananya S.', id: 'ananya@gmail.com', method: 'google' })}
                  >
                    Google
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    icon={MessageSquare}
                    onClick={() => { setOtpMode(true); setError('') }}
                  >
                    OTP Login
                  </Button>
                </div>
              </>
            )}

            {role === 'captain' && !otpMode && (
              <button
                type="button"
                className="w-full text-center text-label-lg text-on-surface-variant"
                onClick={() => { setOtpMode(true); setError('') }}
              >
                Sign In with OTP
              </button>
            )}

            {otpMode && (
              <button
                type="button"
                className="w-full text-center text-label-lg text-secondary"
                onClick={() => { setOtpMode(false); setOtpSent(false); setOtp(''); setError('') }}
              >
                Use password instead
              </button>
            )}
          </form>
        ) : (
          <form className="mt-4 space-y-3" onSubmit={submitAlt}>
            <Field label={role === 'captain' ? 'Captain name' : 'Full name'}>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputClass} />
            </Field>
            <Field label="Mobile number">
              <div className="flex gap-2">
                <span className="inline-flex h-11 items-center rounded-md border border-outline-variant px-3 text-label-lg">+91</span>
                <input
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  inputMode="numeric"
                  placeholder="10-digit mobile"
                  className={inputClass}
                />
              </div>
            </Field>
            {role === 'captain' && (
              <Field label="Boat name and registration">
                <input value={boat} onChange={(e) => setBoat(e.target.value)} placeholder="KL-07-SB-2231" className={inputClass} />
              </Field>
            )}
            <Field label={role === 'captain' ? 'Create passcode' : 'Create password or PIN'}>
              <input
                type="password"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                placeholder="At least 4 characters"
                className={inputClass}
              />
            </Field>
            {error && <p className="text-label-md text-error">{error}</p>}
            <Button type="submit" size="lg" block>{t.altSubmit}</Button>
          </form>
        )}

        <p className="mt-4 text-center text-label-md text-on-surface-variant">
          Demo login: any password of 4+ characters, or OTP 1234.
        </p>
      </div>
    </div>
  )
}
