/**
 * Convert camelCase keys to snake_case
 */
const camelToSnake = (obj) => {
  if (typeof obj !== 'object' || obj === null) return obj;
  if (Array.isArray(obj)) return obj.map(camelToSnake);

  return Object.keys(obj).reduce((acc, key) => {
    const snakeKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
    acc[snakeKey] = camelToSnake(obj[key]);
    return acc;
  }, {});
};

/**
 * Convert snake_case keys to camelCase
 */
const snakeToCamel = (obj) => {
  if (typeof obj !== 'object' || obj === null) return obj;
  if (Array.isArray(obj)) return obj.map(snakeToCamel);

  return Object.keys(obj).reduce((acc, key) => {
    const camelKey = key.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
    acc[camelKey] = snakeToCamel(obj[key]);
    return acc;
  }, {});
};

/**
 * Generate a unique application number: LS-YYYYMMDD-XXXXXXXX
 */
const generateAppNumber = () => {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `LS-${date}-${random}`;
};

/**
 * Format number as Indian currency string
 */
const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Paginate an array (for in-memory use)
 */
const paginate = (array, page = 1, limit = 20) => {
  const offset = (page - 1) * limit;
  return {
    data: array.slice(offset, offset + limit),
    total: array.length,
    page,
    limit,
  };
};

module.exports = { camelToSnake, snakeToCamel, generateAppNumber, formatCurrency, paginate };
