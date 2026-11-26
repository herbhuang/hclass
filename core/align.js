// 9 positions, "vertical horizontal", e.g. "top start"
export const VALIGN = [['top', 'Top'], ['middle', 'Middle'], ['bottom', 'Bottom']]
export const HALIGN = [['start', 'left'], ['center', 'center'], ['end', 'right']]
export const alignName = a => a === 'middle center' ? 'Center' : `${VALIGN.find(x => x[0] === a.split(' ')[0])[1]} ${HALIGN.find(x => x[0] === a.split(' ')[1])[1]}`
const validAlign = a => typeof a === 'string' && VALIGN.some(x => x[0] === a.split(' ')[0]) && HALIGN.some(x => x[0] === a.split(' ')[1])
// older saves stored only the horizontal part
export const migrateAlign = (a, v = 'middle') => validAlign(a) ? a : ['start', 'center', 'end'].includes(a) ? `${v} ${a}` : null
