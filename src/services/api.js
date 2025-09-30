const LS_KEY = 'leaves_v1'

function load() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY)) ?? { leaves: [], seq: 1 }
  } catch {
    return { leaves: [], seq: 1 }
  }
}
function save(db) { localStorage.setItem(LS_KEY, JSON.stringify(db)) }

export async function fetchLeaves(ym) {
  const db = load()
  const items = db.leaves.filter(
    x => x.startDate.slice(0,7) === ym || x.endDate.slice(0,7) === ym
  )
  await delay(120)
  return items
}

export async function fetchLeavesAll() {
  const db = load()
  await delay(50)
  return [...db.leaves].sort((a, b) => b.id - a.id)
}

export async function createLeave(payload) {
  const db = load()
  const id = db.seq++
  const now = new Date().toISOString()
  const rec = {
    id,
    status: 'pending',
    createdAt: now,
    ...payload,
    endDate: payload.endDate || payload.startDate,
  }
  db.leaves.push(rec); save(db)
  await delay(120)
  return rec
}

export async function patchLeaveStatus(id, status) {
  const db = load()
  const idx = db.leaves.findIndex(x => x.id === id)
  if (idx >= 0) { db.leaves[idx].status = status; save(db) }
  await delay(80)
  return db.leaves[idx]
}

export async function fetchStats(ym) {
  const leaves = await fetchLeaves(ym)
  const approved = leaves.filter(l => l.status === 'approved')
  const daysTaken = approved.reduce((sum, l) => sum + calcDays(l), 0)
  const hoursLeft = Math.max(0, 96 - daysTaken * 8) 
  const daysLeft = Math.max(0, 12 - daysTaken)
  return { daysTaken, daysLeft, hoursLeft }
}

export function calcDays(l) {
  if (l.isHalfDay) return 0.5
  const s = new Date(l.startDate)
  const e = new Date(l.endDate || l.startDate)
  const days = Math.floor((e - s) / 86400000) + 1
  return Math.max(0.5, days)
}

function delay(ms){ return new Promise(r => setTimeout(r, ms)) }
