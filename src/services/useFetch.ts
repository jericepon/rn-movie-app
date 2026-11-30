import { useCallback, useEffect, useState } from "react";

export function useFetch<T>(fetchFunction: () => Promise<T>, autoFetch = true) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(autoFetch)
  const [error, setError] = useState<Error | null>(null)

  const request = useCallback(
    () => Promise.resolve().then(fetchFunction),
    [fetchFunction]
  )

  const fetchData = useCallback(() => {
    setLoading(true)
    setError(null)
    return request()
      .then((result) => {
        setData(result)
      })
      .catch((error: unknown) => {
        setError(error instanceof Error ? error : new Error('An error occured'))
      })
      .finally(() => {
        setLoading(false)
      })
  }, [request])

  function reset() {
    setData(null)
    setLoading(false)
    setError(null)
  }

  useEffect(() => {
    if (!autoFetch) return

    let active = true
    request()
      .then((result) => {
        if (active)
        {
          setData(result)
          setError(null)
        }
      })
      .catch((error: unknown) => {
        if (active)
        {
          setError(error instanceof Error ? error : new Error('An error occured'))
        }
      })
      .finally(() => {
        if (active)
        {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [autoFetch, request])

  return { data, loading, error, refetch: fetchData, reset }
}