export function getInitials(name = '') {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0]?.toUpperCase() || '').join('');
}
export function countBy(items, key) {
  return items.reduce((result, item) => {
    const value = item[key] || 'Not specified';
    result[value] = (result[value] || 0) + 1;
    return result;
  }, {});
}