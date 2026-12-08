import type { FormEvent } from 'react'
import { Search, X } from 'lucide-react'
import { Button, InputAdornment, Stack, TextField } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import {
  clearSearch,
  searchSection,
  setSearchQuery,
} from '../features/sectionMapping/sectionMappingSlice'
import { selectSearchQuery } from '../features/sectionMapping/sectionMappingSelectors'

function SectionSearch() {
  const dispatch = useAppDispatch()
  const query = useAppSelector(selectSearchQuery)
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    dispatch(searchSection())
  }

  const handleClear = () => {
    dispatch(clearSearch())
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25}>
        <TextField
          className="search-input"
          fullWidth
          value={query}
          onChange={(event) => dispatch(setSearchQuery(event.target.value))}
          placeholder="Try 80GGA, 139(5), or another old Act section"
          aria-label="Old Income Tax Act section"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={19} aria-hidden="true" />
                </InputAdornment>
              ),
            },
          }}
        />
        <Stack direction="row" spacing={1.25}>
          <Button
            type="submit"
            variant="contained"
            startIcon={<Search size={17} aria-hidden="true" />}
            sx={{ minWidth: 132, boxShadow: 'none' }}
          >
            Search
          </Button>
          <Button
            type="button"
            variant="outlined"
            color="inherit"
            startIcon={<X size={17} aria-hidden="true" />}
            onClick={handleClear}
            sx={{ color: 'text.secondary', borderColor: 'divider' }}
          >
            Clear
          </Button>
        </Stack>
      </Stack>
    </form>
  )
}

export default SectionSearch
