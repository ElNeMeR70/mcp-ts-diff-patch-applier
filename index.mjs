export function applySurgicalEdit(source, target, replacement) {
  if (!source.includes(target)) throw new Error('Target block not found');
  return source.replace(target, replacement);
}
