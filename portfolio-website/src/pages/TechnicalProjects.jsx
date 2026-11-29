import { useState } from 'react'
import { Dialog, DialogTitle, DialogContent, Typography, Box } from '@mui/material'
import ProjectCard, { CARD_WIDTH } from '../components/ProjectCard'
import placeholder from '../assets/placeholder.png'

export default function TechnicalProjects() {
    const [open, setOpen] = useState(false)
    const GAP = 32;
    const sideOffset = 15;
  
    return (
      <>
      <Box sx={{ pt: 8, px: sideOffset }}>
        <Box sx={{ 
          display: 'grid',
          gridTemplateColumns: `repeat(auto-fill, ${CARD_WIDTH}px)`,
          justifyContent: 'space-between',
          columnGap: `${GAP}px`,
          rowGap: 6,
          maxWidth: `${3 * CARD_WIDTH + 2 * GAP}px`,
          mx: 'auto',   
        }}>
          <ProjectCard
            title="Skin Lesion Malignancy Classifier"
            context="Introduction to AI Capstone"
            description="description text"
            media={placeholder}
            onClick={() => setOpen(true)}
          />
  
          <ProjectCard
            title="Draft Race"
            context="Software Development & Design Course Project"
            description="description text"
            media={placeholder}
            onClick={() => setOpen(true)}
          />
  
          <ProjectCard
            title="Micromouse: Autonomous Mobile Robot"
            context="Robotics: Bodies & Mind Capstone"
            description="description text"
            media={placeholder}
            onClick={() => setOpen(true)}
          />
  
          <Dialog open={open} onClose={() => setOpen(false)}>
            <DialogTitle>Privy</DialogTitle>
            <DialogContent>
              <Typography>More details about the project go here.</Typography>
            </DialogContent>
          </Dialog>
        </Box>
      </Box>
      </>
    )
}