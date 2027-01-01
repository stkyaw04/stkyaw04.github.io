
import { Card, CardActionArea, CardMedia, Box, Typography } from '@mui/material'

export const CARD_WIDTH = 350

export default function ProjectCard({ title, context, description, media, onClick }) {
  return (
    <Card
      sx={{
        width: '100%',
        minWidth: 0,
        aspectRatio: '4 / 3',
        overflow: 'hidden',
        position: 'relative',
        boxShadow: 'none',
        borderRadius: 0,
        border: '0.5px solid black',

        // Hover effect
        '&:hover .project-image': {
          transform: 'scale(1.05)',
        },

        '&:hover .project-overlay': {
          opacity: 1,
          backgroundColor: 'primary.main',
        },

        // Keyboard focus accessibility
        '&:focus-within .project-image': {
          transform: 'scale(1.05)',
        },

        '&:focus-within .project-overlay': {
          opacity: 1,
          backgroundColor: 'primary.main',
        },
      }}
    >
      <CardActionArea
        onClick={onClick}
        sx={{
          width: '100%',
          height: '100%',
          position: 'relative',
        }}
      >
        {/* Project image */}
        <CardMedia
          component="img"
          image={media}
          alt={title}
          className="project-image"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'fill',
            transition: 'transform 0.35s ease',
          }}
        />

        {/* Text overlay */}
        <Box
          className="project-overlay"
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            p: 3,
            color: 'white',
            bgcolor: 'primary.main',
            opacity: 0,
            transition: 'opacity 0.35s ease',
          }}
        >
          <Typography
            variant="h5"
            component="h3"
            sx={{
              fontWeight: 700,
              mb: 1,
            }}
          >
            {title}
          </Typography>

          <Typography
            variant="subtitle2"
            sx={{
              mb: 1.5,
              opacity: 0.85,
              letterSpacing: 1,
            }}
          >
            {context}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              lineHeight: 1.6,
            }}
          >
            {description}
          </Typography>
        </Box>
      </CardActionArea>
    </Card>
  )
}
