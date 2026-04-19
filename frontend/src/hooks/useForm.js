import { useState, useCallback } from 'react'

/**
 * Form state management hook with optional validation.
 * @param {Object} initialValues - initial form field values
 * @param {Function} validate - optional validation function returning errors object
 */
export function useForm(initialValues = {}, validate) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const setValue = useCallback((field, value) => {
    setValues((v) => ({ ...v, [field]: value }))
    // Clear error on change
    if (errors[field]) {
      setErrors((e) => ({ ...e, [field]: '' }))
    }
  }, [errors])

  const setFieldTouched = useCallback((field) => {
    setTouched((t) => ({ ...t, [field]: true }))
  }, [])

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target
    setValue(name, type === 'checkbox' ? checked : value)
  }, [setValue])

  const handleBlur = useCallback((e) => {
    setFieldTouched(e.target.name)
  }, [setFieldTouched])

  const runValidation = useCallback(() => {
    if (!validate) return true
    const errs = validate(values)
    setErrors(errs)
    return Object.keys(errs).length === 0
  }, [validate, values])

  const handleSubmit = useCallback(
    (onSubmit) => async (e) => {
      if (e && e.preventDefault) e.preventDefault()
      // Mark all fields as touched
      const allTouched = Object.keys(values).reduce((acc, k) => ({ ...acc, [k]: true }), {})
      setTouched(allTouched)

      const isValid = runValidation()
      if (!isValid) return

      setIsSubmitting(true)
      try {
        await onSubmit(values)
      } finally {
        setIsSubmitting(false)
      }
    },
    [values, runValidation]
  )

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setIsSubmitting(false)
  }, [initialValues])

  const setAllValues = useCallback((newValues) => {
    setValues((v) => ({ ...v, ...newValues }))
  }, [])

  return {
    values,
    errors,
    touched,
    isSubmitting,
    setValue,
    setFieldTouched,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
    setAllValues,
    setErrors,
  }
}

export default useForm
