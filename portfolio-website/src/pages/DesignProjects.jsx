import { useState } from 'react'
import { Dialog, DialogTitle, DialogContent, Typography, Box } from '@mui/material'
import ProjectCard, { CARD_WIDTH } from '../components/ProjectCard'
import { projects } from '../data/projects'

const GAP = 32;
const SIDE_OFFSET = 15;

export default function DesignProjects() {
  const [selected, setSelected] = useState(null)
  const [open, setOpen] = useState(false)

  const items = projects.filter((p) => p.tags.includes('design'))

  const handleOpen = (project) => {
    setSelected(project)
    setOpen(true)
  }

  return (
    <Box sx={{ pt: 8, px: SIDE_OFFSET }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: `repeat(auto-fill, ${CARD_WIDTH}px)`,
          justifyContent: 'space-between',
          columnGap: `${GAP}px`,
          rowGap: 6,
          maxWidth: `${3 * CARD_WIDTH + 2 * GAP}px`,
          mx: 'auto',
        }}
      >
        {items.map((p) => (
          <ProjectCard key={p.id} {...p} onClick={() => handleOpen(p)} />
        ))}
      </Box>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="project-dialog-title"
        fullWidth
        maxWidth="sm"
      >
        {/* `selected` is kept after closing so the text doesn't vanish mid fade-out */}
        <DialogTitle id="project-dialog-title">{selected?.title}</DialogTitle>
        <DialogContent>
          <Typography>{selected?.details}</Typography>
        </DialogContent>
      </Dialog>
    </Box>
  )
}