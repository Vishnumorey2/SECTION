import { configureStore } from '@reduxjs/toolkit'
import { describe, expect, it } from 'vitest'
import reducer, {
  clearSearch,
  clearSearchHistory,
  searchSection,
  setSearchQuery,
} from './sectionMappingSlice'
import { selectSearchResults } from './sectionMappingSelectors'

function createTestStore() {
  return configureStore({
    reducer: { sectionMapping: reducer },
  })
}

describe('section mapping search', () => {
  it('finds an existing old Act entry and returns the original new Act value', () => {
    const store = createTestStore()
    store.dispatch(setSearchQuery('(11) - Voluntarily before the due date'))
    store.dispatch(searchSection())

    const results = selectSearchResults(store.getState())
    expect(results).toHaveLength(1)
    expect(results[0]?.newSection).toBe('263(1)')
  })

  it('returns no results for a nonexistent section', () => {
    const store = createTestStore()
    store.dispatch(setSearchQuery('section-999999'))
    store.dispatch(searchSection())

    expect(selectSearchResults(store.getState())).toHaveLength(0)
    expect(store.getState().sectionMapping.searchStatus).toBe('notFound')
  })

  it('memoizes the results selector for an unchanged state', () => {
    const store = createTestStore()
    const state = store.getState()

    expect(selectSearchResults(state)).toBe(selectSearchResults(state))
  })

  it('matches old Act text without case sensitivity', () => {
    const store = createTestStore()
    store.dispatch(setSearchQuery('voluntarily before the due date'))
    store.dispatch(searchSection())

    expect(selectSearchResults(store.getState())).toHaveLength(1)
  })

  it('ignores extra spaces in a section identifier', () => {
    const store = createTestStore()
    store.dispatch(setSearchQuery(' ( 11 ) '))
    store.dispatch(searchSection())

    expect(selectSearchResults(store.getState()).map((item) => item.id)).toContain(
      'row-2',
    )
  })

  it('returns every row when an old section has multiple mappings', () => {
    const store = createTestStore()
    store.dispatch(setSearchQuery('10(14)(i)'))
    store.dispatch(searchSection())

    expect(selectSearchResults(store.getState()).length).toBeGreaterThan(1)
  })

  it('preserves a source entry marked Removed without inferring an equivalent', () => {
    const store = createTestStore()
    store.dispatch(setSearchQuery('Under section 16(ii) [Ent. Allowance]'))
    store.dispatch(searchSection())

    expect(selectSearchResults(store.getState()).map((item) => item.newSection)).toContain(
      'Removed',
    )
  })

  it('clears the active search but retains history', () => {
    const store = createTestStore()
    store.dispatch(setSearchQuery('(11)'))
    store.dispatch(searchSection())
    store.dispatch(clearSearch())

    expect(store.getState().sectionMapping.searchQuery).toBe('')
    expect(store.getState().sectionMapping.searchStatus).toBe('idle')
    expect(store.getState().sectionMapping.searchHistory).toEqual(['(11)'])
  })

  it('records searches and can clear search history', () => {
    const store = createTestStore()
    store.dispatch(setSearchQuery('80GGA'))
    store.dispatch(searchSection())
    store.dispatch(setSearchQuery('139(5)'))
    store.dispatch(searchSection())
    store.dispatch(setSearchQuery('80GGA'))
    store.dispatch(searchSection())

    expect(store.getState().sectionMapping.searchHistory).toEqual([
      '80GGA',
      '139(5)',
    ])
    store.dispatch(clearSearchHistory())
    expect(store.getState().sectionMapping.searchHistory).toEqual([])
  })
})
