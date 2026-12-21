const KEY = { rider: 'bw-rider-session', captain: 'bw-captain-session' }

export function readSession(role) {
  try {
    return JSON.parse(localStorage.getItem(KEY[role]) || 'null')
  } catch {
    return null
  }
}

export function saveSession(role, session) {
  localStorage.setItem(KEY[role], JSON.stringify(session))
}

export function clearSession(role) {
  localStorage.removeItem(KEY[role])
}
