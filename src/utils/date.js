export function ym(d = new Date()) {
return d.toISOString().slice(0,7) // 'YYYY-MM'
}


export function startOfMonth(date) {
return new Date(date.getFullYear(), date.getMonth(), 1)
}


export function endOfMonth(date) {
return new Date(date.getFullYear(), date.getMonth() + 1, 0)
}


export function addMonths(date, n) {
return new Date(date.getFullYear(), date.getMonth() + n, 1)
}


export function fmtDate(d) {
return d.toISOString().slice(0,10)
}