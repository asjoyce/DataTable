import { useCallback, useMemo, useState } from 'react'

export function useSelectionManager() {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())
  const [allSelected, setAllSelected] = useState(false)
  const [deselectedIds, setDeselectedIds] = useState<Set<number>>(new Set())

  const isRowSelected = useCallback((id: number) => {
    if (allSelected) return !deselectedIds.has(id)
    return selectedIds.has(id)
  }, [allSelected, deselectedIds, selectedIds])

  const selectId = useCallback((id: number) => {
    if (allSelected) {
      if (deselectedIds.has(id)) {
        const next = new Set(deselectedIds)
        next.delete(id)
        setDeselectedIds(next)
      }
    } else {
      const next = new Set(selectedIds)
      next.add(id)
      setSelectedIds(next)
    }
  }, [allSelected, deselectedIds, selectedIds])

  const deselectId = useCallback((id: number) => {
    if (allSelected) {
      const next = new Set(deselectedIds)
      next.add(id)
      setDeselectedIds(next)
    } else {
      if (selectedIds.has(id)) {
        const next = new Set(selectedIds)
        next.delete(id)
        setSelectedIds(next)
      }
    }
  }, [allSelected, deselectedIds, selectedIds])
  const toggleRow = useCallback((id: number) => {
    if (isRowSelected(id)) deselectId(id)
    else selectId(id)
  }, [isRowSelected, selectId, deselectId])
  const toggleMultiple = useCallback((pageIds: number[], shouldSelect: boolean) => {
    if (allSelected) {
      const next = new Set(deselectedIds)
      pageIds.forEach(id => {
        if (shouldSelect) next.delete(id)
        else next.add(id)
      })
      setDeselectedIds(next)
    } else {
      const next = new Set(selectedIds)
      pageIds.forEach(id => {
        if (shouldSelect) next.add(id)
        else next.delete(id)
      })
      setSelectedIds(next)
    }
  }, [allSelected, deselectedIds, selectedIds])
  const selectAllAcrossPages = useCallback(() => {
    setAllSelected(true)
    setSelectedIds(new Set())
    setDeselectedIds(new Set())
  }, [])

  const clearAll = useCallback(() => {
    setAllSelected(false)
    setSelectedIds(new Set())
    setDeselectedIds(new Set())
  }, [])
  const selectedCount = useCallback((totalRecords: number) => {
    if (allSelected) {
      return Math.max(0, totalRecords - deselectedIds.size)
    }
    return selectedIds.size
  }, [allSelected, deselectedIds, selectedIds])
  const selectedIdsArray = useMemo(() => Array.from(selectedIds), [selectedIds])
  const deselectedIdsArray = useMemo(() => Array.from(deselectedIds), [deselectedIds])

  return {
    isRowSelected,
    toggleRow,
    toggleMultiple,
    selectAllAcrossPages,
    clearAll,
    selectedCount,
    allSelected,
    selectedIdsArray,
    deselectedIdsArray
  }
}
