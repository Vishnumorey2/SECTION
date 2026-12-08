import { ArrowUpRight, BadgeCheck, BookOpen, Landmark, SearchX } from 'lucide-react'
import {
  Alert,
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Link,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { useAppSelector } from '../app/hooks'
import SectionMappingResult from '../components/SectionMappingResult'
import SectionSearch from '../components/SectionSearch'
import SearchHistory from '../components/SearchHistory'
import mappingData from '../data/sectionMappings.json'
import {
  selectSearchQuery,
  selectSearchResults,
  selectSearchStatus,
} from '../features/sectionMapping/sectionMappingSelectors'

function Dashboard() {
  const query = useAppSelector(selectSearchQuery)
  const results = useAppSelector(selectSearchResults)
  const status = useAppSelector(selectSearchStatus)

  return (
    <Box className="app-shell">
      <Box component="header" className="topbar">
        <Container maxWidth={false} className="page-width">
          <Stack
            direction="row"
            sx={{
              minHeight: 76,
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <Box className="brand-mark">
                <Landmark size={20} strokeWidth={2.2} aria-hidden="true" />
              </Box>
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 700, lineHeight: 1.2 }}
                >
                  Income Tax Section Mapper
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Old Act to New Act
                </Typography>
              </Box>
            </Stack>
            <Chip
              size="small"
              icon={<BadgeCheck size={14} />}
              label="Spreadsheet-backed"
              sx={{
                color: 'primary.main',
                bgcolor: '#eaf3ef',
                fontWeight: 600,
                '& .MuiChip-icon': { color: 'primary.main' },
              }}
            />
          </Stack>
        </Container>
      </Box>

      <Container
        component="main"
        maxWidth={false}
        className="page-width"
        sx={{ pt: { xs: 3, sm: 4.5 }, pb: 6 }}
      >
        <Paper
          className="hero-panel"
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 4.5 },
            borderRadius: 4,
            mb: 3,
          }}
        >
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={3}
            sx={{
              position: 'relative',
              zIndex: 1,
              alignItems: { md: 'flex-end' },
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ maxWidth: 650 }}>
              <Stack
                direction="row"
                spacing={1}
                sx={{ mb: 1.2, alignItems: 'center' }}
              >
                <BookOpen size={16} color="#155e52" aria-hidden="true" />
                <Typography
                  variant="overline"
                  sx={{
                    color: 'primary.main',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                  }}
                >
                  Tax reference workspace
                </Typography>
              </Stack>
              <Typography
                component="h1"
                variant="h3"
                sx={{
                  fontFamily: '"Segoe UI", Arial, sans-serif',
                  fontSize: { xs: 28, sm: 36 },
                  lineHeight: 1.15,
                  mb: 1.25,
                }}
              >
                Find the new Act entry
                <br />
                <Box component="span" sx={{ color: 'primary.main' }}>
                  from an old section.
                </Box>
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ maxWidth: 550, lineHeight: 1.7 }}
              >
                Search the provided Income Tax Act, 1961 to Income Tax Act, 2025
                spreadsheet and review every matching source row.
              </Typography>
            </Box>
            <Stack
              direction="row"
              spacing={1.25}
              sx={{
                px: 2,
                py: 1.5,
                border: '1px solid #dfebe5',
                borderRadius: 2.5,
                bgcolor: 'rgba(255,255,255,0.75)',
                minWidth: { md: 188 },
                alignItems: 'center',
              }}
            >
              <Box
                sx={{
                  display: 'grid',
                  width: 38,
                  height: 38,
                  placeItems: 'center',
                  borderRadius: 2,
                  bgcolor: '#e8f2ed',
                  color: 'primary.main',
                }}
              >
                <BookOpen size={19} aria-hidden="true" />
              </Box>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                  {mappingData.mappings.length}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  source rows preserved
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Paper>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 290px' },
            gap: 2.5,
            alignItems: 'start',
          }}
        >
          <Stack spacing={2.5} sx={{ minWidth: 0 }}>
            <Card variant="outlined" sx={{ borderColor: 'divider', borderRadius: 3 }}>
              <CardContent sx={{ p: { xs: 2, sm: 2.75 }, '&:last-child': { pb: 2.75 } }}>
                <Stack spacing={1.8}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Search old section
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Enter a section identifier or text from the old Act entry.
                    </Typography>
                  </Box>
                  <SectionSearch />
                </Stack>
              </CardContent>
            </Card>

            {status === 'notFound' && (
              <Alert
                icon={<SearchX size={19} aria-hidden="true" />}
                severity="info"
                sx={{ borderRadius: 3, alignItems: 'flex-start' }}
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  No mapping found for this section.
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.3 }}>
                  The spreadsheet has no matching old Act entry for “{query}”.
                  This does not confirm whether an equivalent exists in the new
                  Act.
                </Typography>
              </Alert>
            )}

            {status === 'success' && (
              <Stack spacing={1.5}>
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Mapping results
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Source rows matching “{query}”
                    </Typography>
                  </Box>
                  <Chip
                    size="small"
                    label={`${results.length} ${results.length === 1 ? 'match' : 'matches'}`}
                    sx={{ bgcolor: '#eaf3ef', color: 'primary.main', fontWeight: 700 }}
                  />
                </Stack>
                {results.map((mapping) => (
                  <SectionMappingResult key={mapping.id} mapping={mapping} />
                ))}
              </Stack>
            )}

            {status === 'idle' && (
              <Paper
                variant="outlined"
                sx={{
                  py: { xs: 4, sm: 5 },
                  px: 2,
                  textAlign: 'center',
                  borderStyle: 'dashed',
                  borderColor: '#d8e3de',
                  bgcolor: 'rgba(255,255,255,0.65)',
                  borderRadius: 3,
                }}
              >
                <Box
                  sx={{
                    display: 'grid',
                    width: 46,
                    height: 46,
                    placeItems: 'center',
                    mx: 'auto',
                    mb: 1.5,
                    borderRadius: 2.5,
                    bgcolor: '#eaf3ef',
                    color: 'primary.main',
                  }}
                >
                  <SearchX size={21} aria-hidden="true" />
                </Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  Your results will appear here
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  Enter an old Act section above to look through the source sheet.
                </Typography>
              </Paper>
            )}
          </Stack>

          <Stack spacing={2.5}>
            <SearchHistory />
            <Paper
              variant="outlined"
              sx={{ p: 2.25, borderColor: 'divider', borderRadius: 3 }}
            >
              <Stack
                direction="row"
                spacing={1.25}
                sx={{ alignItems: 'flex-start' }}
              >
                <Box sx={{ color: 'primary.main', pt: 0.2 }}>
                  <BookOpen size={17} aria-hidden="true" />
                </Box>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                    About this source
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.6, lineHeight: 1.65 }}
                  >
                    The sheet provides old and new Act entry text, but no
                    dedicated descriptions or change classifications. Values
                    are kept in their original wording.
                  </Typography>
                  <Link
                    href={mappingData.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    underline="hover"
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.5,
                      mt: 1.25,
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    Open source spreadsheet
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </Box>
              </Stack>
            </Paper>
          </Stack>
        </Box>
      </Container>
    </Box>
  )
}

export default Dashboard
