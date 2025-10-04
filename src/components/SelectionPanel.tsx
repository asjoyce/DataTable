import React from 'react'

type Props = {
  totalRecords: number
  selectedCount: number
  allSelected: boolean
  onSelectAll: () => void
  onClearAll: () => void
}

export default function SelectionPanel({ totalRecords, selectedCount, allSelected, onSelectAll, onClearAll }: Props) {
  return (
    <div className="p-2 mb-3" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <div>
        <strong>Selected:</strong> {selectedCount} {totalRecords ? `of ${totalRecords}` : ''}
        {allSelected && <span style={{ marginLeft: 8, color: '#555' }}> (All mode)</span>}
      </div>
      <div style={{ marginLeft: 'auto' }}>
        {allSelected ? (
          <button className="p-button p-component p-button-secondary" onClick={onClearAll}>Clear all</button>
        ) : (
          <>
            <button className="p-button p-component p-button-success" onClick={onSelectAll}>Select all across pages</button>
            <button className="p-button p-component p-button-secondary" onClick={onClearAll} style={{ marginLeft: 8 }}>Deselect all</button>
          </>
        )}
      </div>
    </div>
  )
}
