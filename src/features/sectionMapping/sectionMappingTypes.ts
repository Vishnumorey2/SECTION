export interface SectionSourceNote {
  columnNumber: number
  columnHeader: string
  value: string
}

export interface SectionMapping {
  id: string
  sourceRow: number
  rowLabel: string
  oldSection: string
  newSection: string
  sourceNotes: SectionSourceNote[]
  sourceCells: string[]
}

export interface SectionMappingDataset {
  source: string
  sourceUrl: string
  sourceColumns: string[]
  mappings: SectionMapping[]
}

export type SearchStatus = 'idle' | 'success' | 'notFound'

export interface SectionMappingState {
  mappings: SectionMapping[]
  searchQuery: string
  selectedMapping: SectionMapping | null
  searchHistory: string[]
  searchStatus: SearchStatus
}

export function normalizeSectionQuery(value: string): string {
  return value.trim().replace(/\s+/g, '').toLowerCase()
}
