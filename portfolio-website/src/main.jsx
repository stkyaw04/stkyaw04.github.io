import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createTheme, ThemeProvider } from '@mui/material'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/dm-sans/700.css'
import '@fontsource/atkinson-hyperlegible/400.css'
import '@fontsource/atkinson-hyperlegible/700.css'
import App from './App.jsx'
import './index.css'

const theme = createTheme({
  typography: {
    fontFamily: '"DM Sans", system-ui, sans-serif',
    h5: { fontWeight: 700, letterSpacing: '-0.01em' },
    subtitle1: { fontWeight: 500 },
  },
  palette: {
    primary: { main: '#99547e', contrastText: '#ffffff' },
    secondary: { main: '#FFC43D', contrastText: '#1a1a1a' },
    icon: { main: '#a45d89'},
    success: { main: '#06D6A0', contrastText: '#1a1a1a' },
    error: { main: '#EF476F', contrastText: '#ffffff' },
    background: { default: '#f3f2b6', paper: '#ffffff' },
    text: { primary: '#000000', secondary: '#1a1a1a' },
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </StrictMode>,
)