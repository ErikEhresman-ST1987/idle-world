// Count distinct nonblank string IDs; preserve exact ID identity.
export function countUniqueCountyIds(ids) {
  return new Set(ids.filter(id => typeof id === 'string' && id.trim() !== '')).size;
}
