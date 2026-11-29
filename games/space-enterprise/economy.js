// S01: independent, testable economy. All values are provisional.
export const rate = level => level;
export const cost = level => Math.ceil(10 * 1.6 ** (level-1));
export function accrue(state, now) {
 const elapsed = Math.max(0, now-state.last)/1000;
 return {...state, credits:state.credits+elapsed*rate(state.level), last:Math.max(now,state.last)};
}
export function upgrade(state) {
 const price=cost(state.level);
 return Number.isFinite(price)&&state.credits>=price ? {...state,credits:state.credits-price,level:state.level+1}:state;
}
