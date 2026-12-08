import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { normalizeSectionQuery } from './sectionMappingTypes'

export const selectMappings = (state: RootState) =>
  state.sectionMapping.mappings

export const selectSearchQuery = (state: RootState) =>
  state.sectionMapping.searchQuery

export const selectSelectedMapping = (state: RootState) =>
  state.sectionMapping.selectedMapping

export const selectSearchHistory = (state: RootState) =>
  state.sectionMapping.searchHistory

export const selectSearchStatus = (state: RootState) =>
  state.sectionMapping.searchStatus

export const selectSearchResults = createSelector(
  [selectMappings, selectSearchQuery, selectSearchStatus],
  (mappings, searchQuery, searchStatus) => {
    const normalizedQuery = normalizeSectionQuery(searchQuery)

    if (searchStatus !== 'success' || !normalizedQuery) {
      return []
    }

    return mappings.filter(
      (mapping) =>
        mapping.oldSection &&
        normalizeSectionQuery(mapping.oldSection).includes(normalizedQuery),
    )
  },
)
