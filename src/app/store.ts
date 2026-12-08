import { configureStore } from '@reduxjs/toolkit'
import sectionMappingReducer from '../features/sectionMapping/sectionMappingSlice'

export const store = configureStore({
  reducer: {
    sectionMapping: sectionMappingReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
