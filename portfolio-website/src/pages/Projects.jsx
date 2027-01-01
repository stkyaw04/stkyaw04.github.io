import { Box } from '@mui/material'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

export default function Projects({ onSelect }) {
  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        minHeight: 0,
        overflowY: 'auto',
        overflowX: 'hidden',
        boxSizing: 'border-box',
        p: 0,
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(3, minmax(0, 1fr))',
          },
          gap: 0,
          width: '100%',
          m: 0,
        }}
      >
        {projects.map((p) => (
          <ProjectCard
            key={p.id}
            {...p}
            onClick={() => onSelect(p)}
          />
        ))}
      </Box>
    </Box>
  )
}