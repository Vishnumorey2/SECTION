import { Card, CardContent, Stack, Typography } from '@mui/material'
import type { SectionMapping } from '../features/sectionMapping/sectionMappingTypes'

interface SectionDetailsProps {
  mapping: SectionMapping
  act: 'old' | 'new'
}

function SectionDetails({ mapping, act }: SectionDetailsProps) {
  const isOldAct = act === 'old'
  const heading = isOldAct ? 'Income Tax Act, 1961' : 'Income Tax Act, 2025'
  const value = isOldAct ? mapping.oldSection : mapping.newSection
  const missingText = isOldAct
    ? 'No old Act entry is recorded in this source row.'
    : 'No new Act entry is recorded in this source row.'

  return (
    <Card
      variant="outlined"
      sx={{
        height: '100%',
        borderColor: isOldAct ? '#e5ebe8' : '#d8e9e2',
        bgcolor: isOldAct ? '#fbfcfb' : '#f6faf8',
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5 }, '&:last-child': { pb: 2.5 } }}>
        <Stack spacing={1.1}>
          <Typography
            variant="overline"
            sx={{
              color: isOldAct ? 'text.secondary' : 'primary.main',
              fontWeight: 700,
              letterSpacing: '0.1em',
              lineHeight: 1.4,
            }}
          >
            {isOldAct ? 'Old Act entry' : 'New Act entry'}
          </Typography>
          <Typography variant="subtitle2" color="text.secondary">
            {heading}
          </Typography>
          <Typography
            className="section-value"
            variant="body1"
            sx={{ minHeight: 48, fontWeight: 650, lineHeight: 1.55 }}
          >
            {value || missingText}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default SectionDetails
