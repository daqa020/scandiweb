/**
 * Convert a string to kebab-case.
 * "Running Short" → "running-short"
 */
export function toKebabCase(str) {
  if (!str) return '';
  return str
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
}

/**
 * Format a price with currency symbol and 2 decimal places.
 * formatPrice(50, "$") → "$50.00"
 */
export function formatPrice(amount, symbol = '$') {
  return `${symbol}${Number(amount).toFixed(2)}`;
}

/**
 * Generate a unique key for a cart item based on product ID and selected attributes.
 */
export function generateCartItemKey(productId, selectedAttributes) {
  const attrStr = Object.entries(selectedAttributes || {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}:${value}`)
    .join('-');
  return `${productId}${attrStr ? '-' + attrStr : ''}`;
}
