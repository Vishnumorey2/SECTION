import { Clock3, History, Search, Trash2 } from 'lucide-react'
import {
  Box,
  Button,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import {
  clearSearchHistory,
  searchSection,
  setSearchQuery,
} from '../features/sectionMapping/sectionMappingSlice'
import { selectSearchHistory } from '../features/sectionMapping/sectionMappingSelectors'

function SearchHistory() {
  const dispatch = useAppDispatch()
  const history = useAppSelector(selectSearchHistory)

  const searchAgain = (query: string) => {
    dispatch(setSearchQuery(query))
    dispatch(searchSection())
  }

  return (
    <Paper
      variant="outlined"
      sx={{ p: 2.25, borderColor: 'divider', borderRadius: 3 }}
    >
      <Stack
        direction="row"
        spacing={1}
        sx={{ mb: 1.5, alignItems: 'center', justifyContent: 'space-between' }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <History size={17} color="#155e52" aria-hidden="true" />
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Recent searches
          </Typography>
        </Stack>
        {history.length > 0 && (
          <IconButton
            size="small"
            aria-label="Clear search history"
            title="Clear search history"
            onClick={() => dispatch(clearSearchHistory())}
          >
            <Trash2 size={16} aria-hidden="true" />
          </IconButton>
        )}
      </Stack>

      {history.length === 0 ? (
        <Box sx={{ py: 1.5, textAlign: 'center' }}>
          <Clock3 size={20} color="#9aa9a3" aria-hidden="true" />
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
            Your searches will appear here.
          </Typography>
        </Box>
      ) : (
        <Stack spacing={0.5}>
          {history.map((query) => (
            <Button
              key={query}
              variant="text"
              color="inherit"
              onClick={() => searchAgain(query)}
              startIcon={<Search size={15} aria-hidden="true" />}
              sx={{
                justifyContent: 'flex-start',
                minHeight: 38,
                color: 'text.secondary',
                fontWeight: 500,
              }}
            >
              {query}
            </Button>
          ))}
        </Stack>
      )}
    </Paper>
  )
}

export default SearchHistory
