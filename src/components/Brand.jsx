import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { IconButton } from './ui'

export function useTheme() {
  const [dark, setDark] = useState(() => localStorage.getItem('bw-theme') === 'dark')
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('bw-theme', dark ? 'dark' : 'light')
  }, [dark])
  return [dark, setDark]
}

export function ThemeToggle({ className }) {
  const [dark, setDark] = useTheme()
  return (
    <IconButton
      icon={dark ? Sun : Moon}
      label={dark ? 'Light mode' : 'Dark mode'}
      variant="flat"
      className={className}
      onClick={() => setDark(!dark)}
    />
  )
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="inline-flex size-9 items-center justify-center rounded-md bg-accent">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="#111317" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 15h18l-3 5H6z" />
          <path d="M8 15V8l6-4v11" />
          <path d="M2 21c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1" />
        </svg>
      </span>
      <span className="font-display text-title-lg">BoatWala</span>
    </span>
  )
}
