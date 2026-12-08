import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import sectionMappingData from '../../data/sectionMappings.json'
import {
  normalizeSectionQuery,
  type SectionMappingDataset,
  type SectionMappingState,
} from './sectionMappingTypes'

const dataset: SectionMappingDataset = sectionMappingData

const initialState: SectionMappingState = {
  mappings: dataset.mappings,
  searchQuery: '',
  selectedMapping: null,
  searchHistory: [],
  searchStatus: 'idle',
}

const sectionMappingSlice = createSlice({
  name: 'sectionMapping',
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload
      state.selectedMapping = null
      state.searchStatus = 'idle'
    },
    searchSection(state) {
      const query = state.searchQuery.trim()
      const normalizedQuery = normalizeSectionQuery(query)
      state.searchQuery = query

      if (!normalizedQuery) {
        state.selectedMapping = null
        state.searchStatus = 'idle'
        return
      }

      const matches = state.mappings.filter(
        (mapping) =>
          mapping.oldSection &&
          normalizeSectionQuery(mapping.oldSection).includes(normalizedQuery),
      )

      state.selectedMapping = matches[0] ?? null
      state.searchStatus = matches.length > 0 ? 'success' : 'notFound'
      state.searchHistory = [
        query,
        ...state.searchHistory.filter(
          (item) => normalizeSectionQuery(item) !== normalizedQuery,
        ),
      ]
    },
    clearSearch(state) {
      state.searchQuery = ''
      state.selectedMapping = null
      state.searchStatus = 'idle'
    },
    clearSearchHistory(state) {
      state.searchHistory = []
    },
  },
})

export const {
  setSearchQuery,
  searchSection,
  clearSearch,
  clearSearchHistory,
} = sectionMappingSlice.actions

export default sectionMappingSlice.reducer
