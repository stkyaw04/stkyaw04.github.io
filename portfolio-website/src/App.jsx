import { useState } from 'react'
import {ButtonGroup, Button, Typography, Paper, Box} from '@mui/material'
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

// new layout
import NameBanner from './components/NameBanner'
import SideMenu from './components/SideMenu'
import Projects from './pages/Projects'
import SideQuests from './pages/SideQuests'

const pages = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects '},
  // { id: 'design', label: 'Design Projects' },
  // { id: 'technical', label: 'Technical Projects' },
  // { id: 'data', label: 'Data Projects' },
  // { id: 'research', label: 'Research' },
  { id: 'writing', label: 'Papers & Prose' },
  { id: 'sidequests', label: 'Side Quests' },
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
    {/* <div className='container'>
      <NameBanner />
      <SideMenu pages={pages} currentPage={page} onPageChange={goTo} />
    </div> */}
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', minHeight: 0, overflow: 'hidden', }}>
      <NameBanner />
      <Box sx={{ display: 'flex', flex: 1, minHeight: 0, overflow: 'hidden', }}>
          <SideMenu pages={pages} currentPage={page} onPageChange={goTo} />
          <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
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
                  {page === 'projects' && (
                    <Projects onSelect={setProject} />
                  )}
                  {page === 'sidequests' && <SideQuests />}
                </>
              )}
          </Box>
      </Box>
    </Box> 
    </>
  )
}

export default App
