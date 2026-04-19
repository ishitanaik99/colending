/**
 * Validate Indian PAN number format: ABCDE1234F
 */
export function validatePAN(pan) {
  if (!pan) return false
  return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan.trim().toUpperCase())
}

/**
 * Validate Indian mobile phone number (10 digits, starts with 6-9)
 */
export function validatePhone(phone) {
  if (!phone) return false
  return /^[6-9]\d{9}$/.test(phone.trim())
}

/**
 * Validate email address
 */
export function validateEmail(email) {
  if (!email) return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

/**
 * Required field check — returns true if value is non-empty
 */
export function required(value) {
  if (value === null || value === undefined) return false
  if (typeof value === 'string') return value.trim().length > 0
  return true
}

/**
 * Validate GSTIN format
 */
export function validateGSTIN(gstin) {
  if (!gstin) return false
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gstin.trim())
}

/**
 * Validate positive number
 */
export function isPositiveNumber(value) {
  const num = Number(value)
  return !isNaN(num) && num > 0
}

/**
 * Validate minimum value
 */
export function minValue(value, min) {
  const num = Number(value)
  return !isNaN(num) && num >= min
}

/**
 * Validate maximum value
 */
export function maxValue(value, max) {
  const num = Number(value)
  return !isNaN(num) && num <= max
}

/**
 * Build validation error messages
 */
export function validate(rules, values) {
  const errors = {}
  for (const [field, fieldRules] of Object.entries(rules)) {
    for (const rule of fieldRules) {
      const error = rule(values[field], values)
      if (error) {
        errors[field] = error
        break
      }
    }
  }
  return errors
}

// Rule factories
export const rules = {
  required: (msg = 'This field is required') => (value) =>
    !required(value) ? msg : null,
  email: (msg = 'Invalid email address') => (value) =>
    value && !validateEmail(value) ? msg : null,
  phone: (msg = 'Invalid phone number') => (value) =>
    value && !validatePhone(value) ? msg : null,
  pan: (msg = 'Invalid PAN (e.g. ABCDE1234F)') => (value) =>
    value && !validatePAN(value) ? msg : null,
  min: (min, msg) => (value) =>
    value && !minValue(value, min) ? (msg || `Minimum value is ${min}`) : null,
  max: (max, msg) => (value) =>
    value && !maxValue(value, max) ? (msg || `Maximum value is ${max}`) : null,
}
