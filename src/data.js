// Map coordinates are in the HarborMap viewBox (0 0 400 640).
export const docks = [
  { id: 'fkc', name: 'Fort Kochi Dock', short: 'Fort Kochi', x: 70, y: 470, open: true },
  { id: 'ekm', name: 'Ernakulam Main Jetty', short: 'Ernakulam', x: 330, y: 250, open: true },
  { id: 'vyp', name: 'Vypin Dock', short: 'Vypin', x: 110, y: 170, open: true },
  { id: 'bol', name: 'Bolgatty Island Dock', short: 'Bolgatty', x: 250, y: 120, open: true },
  { id: 'wil', name: 'Willingdon Island Dock', short: 'Willingdon', x: 215, y: 420, open: false },
  { id: 'mtc', name: 'Mattancherry Dock', short: 'Mattancherry', x: 120, y: 560, open: true },
]

export const dockById = Object.fromEntries(docks.map((d) => [d.id, d]))

export const boatTypes = [
  {
    id: 'shuttle',
    name: 'Shuttle',
    tagline: 'Shared seat, fixed docks',
    seats: 1,
    capacity: '1 seat',
    eta: 3,
    baseFare: 40,
    perKm: 12,
    emoji: 'ferry',
  },
  {
    id: 'speedboat',
    name: 'Speedboat',
    tagline: 'Private, fastest',
    seats: 6,
    capacity: 'Up to 6',
    eta: 5,
    baseFare: 220,
    perKm: 60,
    emoji: 'speed',
  },
  {
    id: 'auto',
    name: 'Water auto',
    tagline: 'Private, budget',
    seats: 3,
    capacity: 'Up to 3',
    eta: 4,
    baseFare: 90,
    perKm: 25,
    emoji: 'auto',
  },
  {
    id: 'yacht',
    name: 'Yacht charter',
    tagline: 'Hourly, with crew',
    seats: 12,
    capacity: 'Up to 12',
    eta: 25,
    baseFare: 3500,
    perHour: 3500,
    emoji: 'yacht',
  },
]

export function distanceKm(a, b) {
  const dx = a.x - b.x
  const dy = a.y - b.y
  return Math.round((Math.hypot(dx, dy) / 70) * 10) / 10
}

export function fareFor(boat, from, to, hours = 2) {
  if (boat.perHour) return boat.perHour * hours
  return Math.round(boat.baseFare + boat.perKm * distanceKm(from, to))
}

export const inr = (n) => '₹' + n.toLocaleString('en-IN')

export const captains = [
  { id: 'C-1042', name: 'Rajesh Nair', boat: 'KL-07-SB-2231', type: 'Speedboat', rating: 4.9, status: 'on-trip', x: 200, y: 300, trips: 12 },
  { id: 'C-1077', name: 'Anil Kumar', boat: 'KL-07-WA-0912', type: 'Water auto', rating: 4.8, status: 'online', x: 150, y: 230, trips: 9 },
  { id: 'C-1103', name: 'Thomas Joseph', boat: 'KL-07-SH-4410', type: 'Shuttle', rating: 4.7, status: 'online', x: 280, y: 190, trips: 15 },
  { id: 'C-1118', name: 'Suresh Menon', boat: 'KL-07-SB-1187', type: 'Speedboat', rating: 4.6, status: 'online', x: 95, y: 400, trips: 7 },
  { id: 'C-1152', name: 'Biju Varghese', boat: 'KL-07-YT-0055', type: 'Yacht charter', rating: 5.0, status: 'on-trip', x: 260, y: 360, trips: 2 },
  { id: 'C-1190', name: 'Faisal Ali', boat: 'KL-07-WA-3306', type: 'Water auto', rating: 4.5, status: 'offline', x: 330, y: 300, trips: 0 },
  { id: 'C-1201', name: 'Pradeep Das', boat: 'KL-07-SH-7781', type: 'Shuttle', rating: 4.8, status: 'online', x: 140, y: 520, trips: 11 },
]

export const initialDispatch = [
  { id: 'BW-8F21K', rider: 'Ananya S.', from: 'fkc', to: 'ekm', type: 'Speedboat', fare: 520, status: 'pending', time: '16:21', captain: null },
  { id: 'BW-8F1ZQ', rider: 'Rohit M.', from: 'vyp', to: 'bol', type: 'Water auto', fare: 140, status: 'pending', time: '16:19', captain: null },
  { id: 'BW-8F1X2', rider: 'Meera K.', from: 'ekm', to: 'mtc', type: 'Shuttle', fare: 95, status: 'assigned', time: '16:14', captain: 'C-1103' },
  { id: 'BW-8F1T7', rider: 'Karthik R.', from: 'bol', to: 'fkc', type: 'Speedboat', fare: 610, status: 'on-trip', time: '16:08', captain: 'C-1042' },
  { id: 'BW-8F1P0', rider: 'Sneha P.', from: 'fkc', to: 'fkc', type: 'Yacht charter', fare: 10500, status: 'on-trip', time: '15:40', captain: 'C-1152' },
  { id: 'BW-8F1L4', rider: 'Arjun V.', from: 'mtc', to: 'vyp', type: 'Water auto', fare: 180, status: 'completed', time: '15:31', captain: 'C-1077' },
  { id: 'BW-8F1H9', rider: 'Divya N.', from: 'ekm', to: 'bol', type: 'Shuttle', fare: 60, status: 'completed', time: '15:22', captain: 'C-1201' },
  { id: 'BW-8F1D3', rider: 'Nikhil T.', from: 'vyp', to: 'ekm', type: 'Speedboat', fare: 480, status: 'cancelled', time: '15:10', captain: null },
]

export const recentPlaces = [
  { dock: 'ekm', label: 'Work', sub: 'Ernakulam Main Jetty' },
  { dock: 'bol', label: 'Bolgatty Palace', sub: 'Bolgatty Island Dock' },
  { dock: 'mtc', label: 'Jew Town', sub: 'Mattancherry Dock' },
]
