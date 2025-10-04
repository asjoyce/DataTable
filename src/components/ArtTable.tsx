import { useEffect, useMemo, useState } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { useArtworks } from '../hooks/useArtWorks.ts'
import { useSelectionManager } from '../hooks/useSelectionManager'
import SelectionPanel from './SelectionPanel'
import type { Artwork } from '../types'

export default function ArtTable() {
  const pageSize = 10
  const { data, loading, error, totalRecords, fetchPage, rows } = useArtworks(pageSize)
  const selection = useSelectionManager()
  const [currentPage, setCurrentPage] = useState(1)
  useEffect(() => { fetchPage(1) }, [fetchPage])
  const pageIds = useMemo(() => data.map(d => d.id), [data])
  const selectedRowsOnPage = useMemo(
    () => data.filter(d => selection.isRowSelected(d.id)),
    [data, selection]
  )
  const onSelectionChange = (e: { value: Artwork[] }) => {
    const newSelectedIdsOnPage = new Set(e.value.map(r => r.id))
    const previouslySelectedOnPage = new Set(data.filter(d => selection.isRowSelected(d.id)).map(d => d.id))
    pageIds.forEach(id => {
      const was = previouslySelectedOnPage.has(id)
      const now = newSelectedIdsOnPage.has(id)
      if (!was && now) selection.toggleRow(id)
      if (was && !now) selection.toggleRow(id) 
    })
  }

  const onPage = (e: any) => {
    const newPage = (e.page ?? 0) + 1
    setCurrentPage(newPage)
    fetchPage(newPage)
  }

  return (
    <div className="p-4">
      <h2>Art Institute — Artworks</h2>

      <SelectionPanel
        totalRecords={totalRecords}
        selectedCount={selection.selectedCount(totalRecords)}
        allSelected={selection.allSelected}
        onSelectAll={() => selection.selectAllAcrossPages()}
        onClearAll={() => selection.clearAll()}
      />

      <DataTable
        value={data}
        paginator
        rows={rows}
        lazy
        first={(currentPage - 1) * rows}
        totalRecords={totalRecords}
        onPage={onPage}
        dataKey="id"
        selection={selectedRowsOnPage}
        onSelectionChange={onSelectionChange}
        selectionMode="multiple"  
      >
        <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>
        <Column field="title" header="Title" />
        <Column field="artist_display" header="Artist" />
        <Column field="place_of_origin" header="Origin" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Date Start" />
        <Column field="date_end" header="Date End" />
      </DataTable>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  )
}
