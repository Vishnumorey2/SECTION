import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import { Provider } from 'react-redux'
import { store } from './app/store'
import Dashboard from './pages/Dashboard'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#155e52', dark: '#104a41', light: '#e5f1ed' },
    secondary: { main: '#b5793e' },
    background: { default: '#f5f7f6', paper: '#ffffff' },
    text: { primary: '#1e2b29', secondary: '#687673' },
    divider: '#e5ebe8',
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
    h1: { fontWeight: 700, letterSpacing: '-0.045em' },
    h2: { fontWeight: 650, letterSpacing: '-0.035em' },
    h3: { fontWeight: 650, letterSpacing: '-0.025em' },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCard: {
      styleOverrides: { root: { backgroundImage: 'none' } },
    },
    MuiButton: {
      styleOverrides: { root: { borderRadius: 10, paddingInline: 18 } },
    },
  },
})

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Dashboard />
      </ThemeProvider>
    </Provider>
  )
}

export default App
