export function cx(...parts) {
  return parts.filter(Boolean).join(' ')
}

const buttonVariants = {
  primary: 'bg-accent text-on-accent hover:brightness-95',
  dark: 'bg-primary text-on-primary hover:opacity-90',
  success: 'bg-secondary text-on-secondary hover:opacity-90',
  outline: 'border border-outline-variant bg-surface-lowest text-on-surface hover:bg-surface-low',
  ghost: 'text-on-surface hover:bg-surface-container',
  danger: 'bg-error-container text-on-error-container hover:opacity-90',
}

const buttonSizes = {
  sm: 'h-9 px-4 text-label-md',
  md: 'h-11 px-5 text-label-lg',
  lg: 'h-14 px-6 text-title-md',
}

export function Button({ variant = 'primary', size = 'md', block, icon: Icon, className, children, ...props }) {
  return (
    <button
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-100 ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40',
        buttonVariants[variant],
        buttonSizes[size],
        block && 'w-full',
        className,
      )}
      {...props}
    >
      {Icon && <Icon className="size-[18px]" strokeWidth={2.25} />}
      {children}
    </button>
  )
}

export function IconButton({ icon: Icon, label, className, variant = 'surface', ...props }) {
  const styles = {
    surface: 'bg-surface-lowest text-on-surface shadow-float hover:bg-surface-low',
    flat: 'bg-surface-container text-on-surface hover:bg-surface-high',
    dark: 'bg-primary text-on-primary',
  }
  return (
    <button
      aria-label={label}
      title={label}
      className={cx(
        'inline-flex size-11 shrink-0 items-center justify-center rounded-full transition duration-100 active:scale-95',
        styles[variant],
        className,
      )}
      {...props}
    >
      <Icon className="size-5" strokeWidth={2.25} />
    </button>
  )
}

const badgeTones = {
  neutral: 'bg-tertiary-container text-on-tertiary-container',
  success: 'bg-secondary-container text-on-secondary-container',
  accent: 'bg-accent text-on-accent',
  dark: 'bg-inverse-surface text-inverse-on-surface',
  error: 'bg-error-container text-on-error-container',
  warning: 'bg-[#FEF3C7] text-warning dark:bg-[#422006] dark:text-[#FCD34D]',
}

export function Badge({ tone = 'neutral', dot, className, children }) {
  return (
    <span
      className={cx(
        'inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-label-sm whitespace-nowrap',
        badgeTones[tone],
        className,
      )}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}

export function CountBadge({ children, className }) {
  return (
    <span
      className={cx(
        'inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-error px-1.5 text-[11px] font-bold text-white tabular',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function LiveDot({ className }) {
  return (
    <span className={cx('relative inline-flex size-2.5', className)}>
      <span className="absolute inset-0 rounded-full bg-secondary animate-ping-ring" />
      <span className="relative size-2.5 rounded-full bg-secondary" />
    </span>
  )
}

export function Card({ elevated, className, children, ...props }) {
  return (
    <div
      className={cx(
        'rounded-lg bg-surface-lowest',
        elevated ? 'shadow-float' : 'border border-outline-variant',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function Segmented({ options, value, onChange, className, dark }) {
  return (
    <div
      className={cx(
        'inline-flex rounded-full p-1',
        dark ? 'bg-white/10' : 'bg-surface-container',
        className,
      )}
    >
      {options.map((o) => {
        const active = o.value === value
        const Icon = o.icon
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={cx(
              'inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full px-4 text-label-lg transition duration-100',
              active
                ? 'bg-primary text-on-primary shadow-sm'
                : dark
                  ? 'text-white/70 hover:text-white'
                  : 'text-on-surface-variant hover:text-on-surface',
            )}
          >
            {Icon && <Icon className="size-4" strokeWidth={2.25} />}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export function Tabs({ tabs, value, onChange, className }) {
  return (
    <div className={cx('flex gap-6 border-b border-outline-variant', className)}>
      {tabs.map((t) => {
        const active = t.value === value
        return (
          <button
            key={t.value}
            onClick={() => onChange(t.value)}
            className={cx(
              'relative -mb-px inline-flex h-11 items-center gap-2 border-b-2 text-label-lg transition duration-100',
              active
                ? 'border-on-surface text-on-surface'
                : 'border-transparent text-on-surface-variant hover:text-on-surface',
            )}
          >
            {t.label}
            {t.count != null && (
              <span
                className={cx(
                  'rounded-full px-1.5 text-[11px] font-bold tabular',
                  active ? 'bg-accent text-on-accent' : 'bg-surface-container text-on-surface-variant',
                )}
              >
                {t.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export function Toggle({ checked, onChange, label }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cx(
        'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-100',
        checked ? 'bg-secondary' : 'bg-surface-highest',
      )}
    >
      <span
        className={cx(
          'inline-block size-5 rounded-full bg-white shadow transition-transform duration-100',
          checked ? 'translate-x-6' : 'translate-x-1',
        )}
      />
    </button>
  )
}

export function Avatar({ name, className }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
  return (
    <span
      className={cx(
        'inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-container font-display text-label-lg font-bold text-on-surface',
        className,
      )}
    >
      {initials}
    </span>
  )
}

export function Stars({ value }) {
  return (
    <span className="inline-flex items-center gap-1 text-label-md text-on-surface">
      <svg viewBox="0 0 20 20" className="size-3.5 fill-accent">
        <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
      </svg>
      {value.toFixed(1)}
    </span>
  )
}
