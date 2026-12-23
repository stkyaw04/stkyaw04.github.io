import { useState } from 'react'
import {ButtonGroup, Button, Typography, Box} from '@mui/material'
import './App.css'
import DesignProjects from './pages/DesignProjects'
import TechnicalProjects from './pages/TechnicalProjects'
import DataProjects from './pages/DataProjects'
import Home from './pages/Home'
import Writing from './pages/Writing'
import Research from './pages/Research'
import { IconButton } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import { useTheme } from '@mui/material'
import Petals from './components/Petals'
import ProjectDetails from './pages/ProjectDetails'

const pages = [
  { id: 'design', label: 'Design Projects' },
  { id: 'technical', label: 'Technical Projects' },
  { id: 'data', label: 'Data Projects' },
  { id: 'research', label: 'Research' },
  { id: 'writing', label: 'Papers & Prose' },
]

const lifted = {
  color: 'var(--ink)',
  bgcolor: 'rgba(255, 255, 255, 0.5)',
  boxShadow: 'var(--shadow-lift)',
  '&:hover': { bgcolor: 'common.white', filter: 'brightness(0.97)' },
}

function App() {
  const [page, setPage] = useState('home') // default page on first load
  const [project, setProject] = useState(null)
  const theme = useTheme()

  const goTo = (id) => {
    setPage(id)
    setProject(null)
  }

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
          <IconButton aria-label="Home Page" onClick={() => goTo('home')} sx={{mr: 2, color: theme.palette.icon.main}}>
            <HomeIcon />
          </IconButton>
          {pages.map(({ id, label }) => (
            <Button
              key={id}
              variant={page === id ? 'contained' : 'outlined'}
              aria-current={page === id ? 'page' : undefined}
              onClick={() => goTo(id)}
              sx={page === id ? undefined : lifted}
            >
              {label}
            </Button>
          ))}
        </ButtonGroup>
      </div>
    </div>

      {project ? (
        <ProjectDetails project={project} onBack={() => setProject(null)} />
      ) : (
        <>
          {page === 'home' && <Home />}
          {page === 'technical' && <TechnicalProjects onSelect={setProject} />}
          {page === 'design' && <DesignProjects onSelect={setProject} />}
          {page === 'data' && <DataProjects onSelect={setProject} />}
          {page === 'research' && <Research onSelect={setProject} />}
          {page === 'writing' && <Writing />}
        </>
      )}
    </>
  )
}

export default App
