import { useEffect, useRef } from 'react'
import { Box, Button, Divider, Typography } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

// Put this file at src/pages/ProjectDetail.jsx
export default function ProjectDetails({ project, onBack }) {
  const headingRef = useRef(null)

  // New "page": scroll to top and move focus to the title for screen readers
  useEffect(() => {
    window.scrollTo(0, 0)
    headingRef.current?.focus()
  }, [project])

  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Team', value: project.team },
    { label: 'Timeline', value: project.timeline },
    { label: 'Tools', value: project.tools },
  ].filter((f) => f.value)

  return (
    <Box
      component="article"
      sx={{ 
        width: '100%',
        boxSizing: 'border-box',
        maxWidth: 900,
        mx: 'auto',
        px: { xs: 2, md: 4 },
        pt: 6,
        pb: 10,
        textAlign: 'left',
     }}
    >
      <Button startIcon={<ArrowBackIcon />} onClick={onBack} sx={{ mb: 3 }}>
        Back to projects
      </Button>

      <Typography
        ref={headingRef}
        tabIndex={-1}
        variant="h3"
        component="h2"
        sx={{ fontWeight: 700, color: 'primary.main', outline: 'none' }}
      >
        {project.title}
      </Typography>

      {project.summary && (
        <Typography sx={{ mt: 1, maxWidth: 560, lineHeight: 1.5 }}>
          {project.summary}
        </Typography>
      )}

      {facts.length > 0 && (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 2,
            mt: 3,
            py: 2,
            borderTop: '1px solid var(--hairline)',
            borderBottom: '1px solid var(--hairline)',
          }}
        >
          {facts.map((f) => (
            <Box key={f.label}>
              <Typography variant="body2" sx={{ color: '#4a4a4a' }}>
                {f.label}
              </Typography>
              <Typography>{f.value}</Typography>
            </Box>
          ))}
        </Box>
      )}

      <Box
        component="img"
        src={project.media}
        alt={project.title}
        sx={{
          display: 'block',
          width: '100%',
          aspectRatio: '16 / 9',
          objectFit: 'cover',
          borderRadius: 4,
          mt: 3,
        }}
      />

      {project.sections?.map((s) => (
        <Box
          key={s.heading}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '140px minmax(0, 1fr)' },
            columnGap: 4,
            rowGap: 1,
            mt: 5,
          }}
        >
          <Typography variant="h6" component="h3" sx={{ fontWeight: 700 }}>
            {s.heading}
          </Typography>
          <Box>
            {s.body && <Typography sx={{ lineHeight: 1.6 }}>{s.body}</Typography>}
            {s.images?.length > 0 && (
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: 2,
                  mt: s.body ? 2 : 0,
                }}
              >
                {s.images.map((img) => (
                  <Box component="figure" key={img.src} sx={{ m: 0 }}>
                    <Box
                      component="img"
                      src={img.src}
                      alt={img.caption}
                      sx={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 3 }}
                    />
                    <Typography component="figcaption" variant="body2" sx={{ mt: 0.5, color: '#4a4a4a' }}>
                      {img.caption}
                    </Typography>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      ))}

      <Divider sx={{ mt: 6, mb: 2 }} />
      <Button startIcon={<ArrowBackIcon />} onClick={onBack}>
        Back to projects
      </Button>
    </Box>
  )
}