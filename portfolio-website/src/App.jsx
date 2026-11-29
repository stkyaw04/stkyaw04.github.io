import { useState } from 'react'
import {ButtonGroup, Button, Typography, Box} from '@mui/material'
import './App.css'
import DesignProjects from './pages/DesignProjects'
import TechnicalProjects from './pages/TechnicalProjects'
import Home from './pages/Home'
import Writing from './pages/Writing'
import Research from './pages/Research'
import { IconButton } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import Website from './pages/Website'
import { useTheme } from '@mui/material'
import Petals from './components/Petals'

const pages = [
  { id: 'design', label: 'Design Projects' },
  { id: 'technical', label: 'Technical Projects' },
  { id: 'research', label: 'Research' },
  { id: 'writing', label: 'Papers & Prose' },
  { id: 'website', label: 'About This Website' },
]

const lifted = {
  color: 'var(--ink)',
  bgcolor: 'rgba(255, 255, 255, 0.5)',
  boxShadow: 'var(--shadow-lift)',
  '&:hover': { bgcolor: 'common.white', filter: 'brightness(0.97)' },
}

function App() {
  const [page, setPage] = useState('home') // default page on first load
  const theme = useTheme()

  return (
    <>
    <Petals />
    <div className='container'>
      <Typography
        variant="h1"
        sx={{
          fontWeight: 700,
          fontSize: 'clamp(2.5rem, 4vw, 3.75rem)',
          letterSpacing: '-0.02em',
          color: '#99547e'
        }}
      >
        Su Thiri Kyaw
      </Typography>
      <div className="page-menu">
        <ButtonGroup variant="outlined">
          <IconButton aria-label="Home Page" onClick={() => setPage('home')} sx={{mr: 2, color: theme.palette.icon.main}}>
            <HomeIcon />
          </IconButton>
          {pages.map(({ id, label }) => (
            <Button
              key={id}
              variant={page === id ? 'contained' : 'outlined'}
              aria-current={page === id ? 'page' : undefined}
              onClick={() => setPage(id)}
              sx={page === id ? undefined : lifted}
            >
              {label}
            </Button>
          ))}
        </ButtonGroup>
      </div>
    </div>

      {page === 'home' && <Home />}
      {page === 'technical' && <TechnicalProjects />}
      {page === 'design' && <DesignProjects />}
      {page === 'research' && <Research />}
      {page === 'writing' && <Writing />}
      {page === 'website' && <Website />}
    </>
  )
}

export default App
