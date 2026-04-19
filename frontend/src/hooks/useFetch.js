import { useState, useEffect, useCallback } from 'react'

/**
 * Generic fetch hook with loading/error/data states.
 * @param {Function} fetchFn - async function that returns data
 * @param {Array} deps - dependency array to re-trigger fetch
 * @param {boolean} immediate - whether to fetch immediately (default: true)
 */
export function useFetch(fetchFn, deps = [], immediate = true) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(immediate)
  const [error, setError] = useState(null)

  const fetch = useCallback(async (...args) => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchFn(...args)
      setData(result)
      return result
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'An error occurred')
      throw err
    } finally {
      setLoading(false)
    }
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (immediate) {
      fetch()
    }
  }, [fetch]) // eslint-disable-line react-hooks/exhaustive-deps

  const refetch = () => fetch()

  return { data, loading, error, refetch, fetch }
}

export default useFetch
