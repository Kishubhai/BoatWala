import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import App from './App'
import RiderApp from './rider/RiderApp'
import CaptainApp from './captain/CaptainApp'
import { useTheme } from './components/Brand'
import { NATIVE_APP } from './native'
import './index.css'

const nativeApps = { rider: RiderApp, captain: CaptainApp }

function NativeRoot() {
  useTheme()
  const Screen = nativeApps[NATIVE_APP]
  return <Screen />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {NATIVE_APP ? (
      <MemoryRouter>
        <NativeRoot />
      </MemoryRouter>
    ) : (
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )}
  </StrictMode>,
)
