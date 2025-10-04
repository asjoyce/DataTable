import { useCallback, useState } from 'react'
import axios from 'axios'
import type { Artwork } from '../types'

type UseArtworksResult = {
  data: Artwork[]
  loading: boolean
  error: string | null
  totalRecords: number
  page: number
  rows: number
  fetchPage: (page: number) => Promise<void>
}

export function useArtworks(initialRows = 10): UseArtworksResult {
  const [data, setData] = useState<Artwork[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalRecords, setTotalRecords] = useState(0)
  const [page, setPage] = useState(1)
  const [rows] = useState(initialRows)

  const fetchPage = useCallback(async (pageToFetch: number) => {
    setLoading(true)
    setError(null)
    try {
      const res = await axios.get('https://api.artic.edu/api/v1/artworks', {
        params: {
          page: pageToFetch,
          limit: rows,
          fields: 'id,title,place_of_origin,artist_display,inscriptions,date_start,date_end'
        }
      })
      const responseData = res.data
      setData(responseData.data || [])
      setTotalRecords(responseData.pagination?.total ?? 0)
      setPage(pageToFetch)
    } catch (err: any) {
      setError(err?.message ?? 'Fetch error')
    } finally {
      setLoading(false)
    }
  }, [rows])
  return { data, loading, error, totalRecords, page, rows, fetchPage }
}
