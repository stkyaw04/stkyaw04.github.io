import { useState } from 'react'
import { Dialog, DialogTitle, DialogContent, Typography, Box } from '@mui/material'
import ProjectCard, { CARD_WIDTH } from '../components/ProjectCard'
import placeholder from '../assets/placeholder.png'
import { projects } from '../data/projects'


const GAP = 32;
const SIDE_OFFSET = 15;

export default function TechnicalProjects() {
    
    const [selected, setSelected] = useState(null)
    const [open, setOpen] = useState(false)
  
    const items = projects.filter((p) => p.tags.includes('technical'))
    return (
      <>
      <Box sx={{ pt: 8, px: SIDE_OFFSET }}>
        <Box sx={{ 
          display: 'grid',
          gridTemplateColumns: `repeat(auto-fill, ${CARD_WIDTH}px)`,
          justifyContent: 'space-between',
          columnGap: `${GAP}px`,
          rowGap: 6,
          maxWidth: `${3 * CARD_WIDTH + 2 * GAP}px`,
          mx: 'auto',   
        }}>
          {items.map((p) => (
            <ProjectCard key={p.id} {...p} onClick={() => setOpen(true)} />
          ))}
        </Box>
  
          <Dialog open={open} onClose={() => setOpen(false)}>
            <DialogTitle>Privy</DialogTitle>
            <DialogContent>
              <Typography>More details about the project go here.</Typography>
            </DialogContent>
          </Dialog>
      </Box>
      </>
    )
}