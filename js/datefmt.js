// date line: a typed pattern. LLLL / LL / L = the system's own full / long / short date · YYYY YY · MMMM MMM MM M · DD D · dddd ddd (weekday) · WW (ISO week) · [text] is kept as is
export const DATE_PRESETS = [['System', 'LLLL'], ['ISO', 'YYYY-MM-DD'], ['ISO + day', 'YYYY-MM-DD ddd'], ['ISO week', 'YYYY-[W]WW'], ['Long', 'dddd, MMMM D'], ['Short', 'ddd, MMM D']]
export const DATE_DEFAULT = 'dddd, MMMM D'
export const OLD_DATES = { long: 'dddd, MMMM D', short: 'ddd, MMM D', full: 'dddd, MMMM D, YYYY', numeric: 'YYYY-MM-DD' }
const dayName = (d, o) => new Intl.DateTimeFormat(undefined, o).format(d)
function isoWeek(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7))   // the Thursday of this week decides the year
  return Math.ceil(((t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7)
}
const p2 = n => String(n).padStart(2, '0')
const DATE_TOKENS = {
  YYYY: d => d.getFullYear(), YY: d => p2(d.getFullYear() % 100),
  MMMM: d => dayName(d, { month: 'long' }), MMM: d => dayName(d, { month: 'short' }), MM: d => p2(d.getMonth() + 1), M: d => d.getMonth() + 1,
  dddd: d => dayName(d, { weekday: 'long' }), ddd: d => dayName(d, { weekday: 'short' }),
  DD: d => p2(d.getDate()), D: d => d.getDate(), WW: d => p2(isoWeek(d)),
  LLLL: d => dayName(d, { dateStyle: 'full' }), LL: d => dayName(d, { dateStyle: 'long' }), L: d => dayName(d, { dateStyle: 'short' }),
}
export const fmtDate = (d, pat) => (pat || DATE_DEFAULT).replace(/\[([^\]]*)\]|LLLL|LL|L|YYYY|YY|MMMM|MMM|MM|M|dddd|ddd|DD|D|WW/g, (m, lit) => lit ?? DATE_TOKENS[m](d))
// clock times shown anywhere other than the clock (end time, Until) follow the same 12 / 24 h preference
// 'system' leaves the hour cycle to the locale (12 h in the US, 24 h in most of the world)
export const hourOpts = pref => pref === 'system' ? { hour: 'numeric' } : pref === '12' ? { hour: 'numeric', hourCycle: 'h12' } : { hour: '2-digit', hourCycle: 'h23' }
export const hm = pref => new Intl.DateTimeFormat(undefined, { ...hourOpts(pref), minute: '2-digit' })
