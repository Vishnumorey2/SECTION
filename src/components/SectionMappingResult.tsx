import { ArrowRight, FileText } from 'lucide-react'
import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from '@mui/material'
import type { SectionMapping } from '../features/sectionMapping/sectionMappingTypes'
import SectionDetails from './SectionDetails'

interface SectionMappingResultProps {
  mapping: SectionMapping
}

function SectionMappingResult({ mapping }: SectionMappingResultProps) {
  return (
    <Card className="result-card" sx={{ borderRadius: 3 }}>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 }, '&:last-child': { pb: 2.5 } }}>
        <Stack
          direction="row"
          spacing={2}
          sx={{ mb: 2, alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Box
              sx={{
                display: 'grid',
                width: 34,
                height: 34,
                placeItems: 'center',
                borderRadius: 2,
                color: 'primary.main',
                bgcolor: 'primary.light',
              }}
            >
              <FileText size={17} aria-hidden="true" />
            </Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              Source row {mapping.sourceRow}
            </Typography>
          </Stack>
          {mapping.rowLabel && (
            <Chip
              size="small"
              variant="outlined"
              label={mapping.rowLabel}
              sx={{
                maxWidth: '55%',
                fontWeight: 500,
                color: 'text.secondary',
                borderColor: 'divider',
              }}
            />
          )}
        </Stack>

        <Box className="result-grid">
          <SectionDetails mapping={mapping} act="old" />
          <Box className="mapping-arrow">
            <ArrowRight size={19} aria-hidden="true" />
          </Box>
          <SectionDetails mapping={mapping} act="new" />
        </Box>

        <Divider sx={{ my: 2.25 }} />
        <Stack spacing={1.1}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            Changes / source notes
          </Typography>
          <Typography variant="body2" color="text.secondary">
            The spreadsheet has no dedicated changes column. The source values
            below are shown as recorded and are not classified.
          </Typography>
          {mapping.sourceNotes.length > 0 ? (
            <Stack spacing={0.75} sx={{ pt: 0.25 }}>
              {mapping.sourceNotes.map((note) => (
                <Stack
                  key={`${mapping.id}-${note.columnNumber}`}
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={{ xs: 0.2, sm: 1 }}
                  sx={{ fontSize: 14 }}
                >
                  <Typography
                    variant="caption"
                    sx={{ minWidth: 170, color: 'text.secondary' }}
                  >
                    {note.columnHeader.trim()
                      ? `Column ${note.columnNumber} · ${note.columnHeader.trim()}`
                      : `Column ${note.columnNumber} · no header`}
                  </Typography>
                  <Typography
                    className="section-value"
                    variant="body2"
                    sx={{ color: 'text.primary' }}
                  >
                    {note.value}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          ) : (
            <Typography variant="body2" color="text.secondary">
              No additional notes are recorded in the source row.
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  )
}

export default SectionMappingResult
