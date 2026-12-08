import { useEffect, useRef, useState } from 'react'
import { Box, Button, Divider, Link, Typography } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

const hasText = (value) => typeof value === 'string' && value.trim().length > 0

function ProjectImage({ image, hero = false }) {
  return (
    <Box component="figure" sx={{ m: 0, minWidth: 0 }}>
      <Box
        component="img"
        src={image.src}
        alt={image.alt ?? ''}
        loading={hero ? 'eager' : 'lazy'}
        sx={{
          display: 'block',
          width: '100%',
          aspectRatio: hero ? '16 / 9' : '4 / 3',
          objectFit: 'contain',
          bgcolor: 'action.hover',
          borderRadius: 2,
        }}
      />
      {hasText(image.caption) && (
        <Typography component="figcaption" variant="body2" sx={{ mt: 1, textAlign: 'center' }}>
          {image.caption}
        </Typography>
      )}
    </Box>
  )
}

function ProjectGallery({ images }) {
  const [current, setCurrent] = useState(0)
  const index = current % images.length
  const hasMultiple = images.length > 1

  return (
    <Box component="section" aria-label="Project gallery" sx={{ mt: 3 }}>
      <Box aria-live="polite">
        <ProjectImage image={images[index]} hero />
        {hasMultiple && (
          <Typography variant="body2" sx={{ textAlign: 'center', mt: 0.5 }}>
            Image {index + 1} of {images.length}
          </Typography>
        )}
      </Box>
      {hasMultiple && (
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 1 }}>
          <Button onClick={() => setCurrent((index + images.length - 1) % images.length)}>
            Previous image
          </Button>
          <Button onClick={() => setCurrent((index + 1) % images.length)}>
            Next image
          </Button>
        </Box>
      )}
    </Box>
  )
}

function ProjectEmbed({ embed }) {
  const title = embed.title || (embed.kind === 'video' ? 'Project demo' : 'Project presentation')
  const sx = {
    display: 'block',
    width: '100%',
    aspectRatio: embed.ratio || '16 / 9',
    border: 0,
    borderRadius: 2,
    bgcolor: 'action.hover',
  }

  return (
    <Box component="section" sx={{ mt: 4 }}>
      <Typography component="h2" variant="h6" sx={{ mb: 1.5 }}>{title}</Typography>
      {embed.kind === 'video' ? (
        <Box component="video" src={embed.src} controls preload="metadata" aria-label={title} sx={sx}>
          {hasText(embed.captionsSrc) && (
            <track kind="captions" src={embed.captionsSrc} srcLang="en" label="English" />
          )}
        </Box>
      ) : (
        <Box
          component="iframe"
          src={embed.src}
          title={title}
          loading="lazy"
          allow="fullscreen; picture-in-picture"
          allowFullScreen
          sx={sx}
        />
      )}
      {hasText(embed.url) && (
        <Link href={embed.url} target="_blank" rel="noopener noreferrer" sx={{ display: 'inline-block', mt: 1 }}>
          Open {title.toLowerCase()} in a new tab
        </Link>
      )}
    </Box>
  )
}

export default function ProjectDetails({ project, onBack }) {
  const headingRef = useRef(null)
  const projectId = project?.id

  useEffect(() => {
    if (projectId) {
      window.scrollTo(0, 0)
      headingRef.current?.focus({ preventScroll: true })
    }
  }, [projectId])

  if (!project) return null

  const gallery = (project.gallery ?? []).filter((image) => hasText(image?.src))
  const links = (project.links ?? []).filter((link) => hasText(link?.label) && hasText(link?.url))
  const embeds = (project.embeds ?? []).filter(
    (embed) => hasText(embed?.src) && ['iframe', 'video'].includes(embed.kind)
  )
  const facts = [
    ['Context', project.context],
    ['Collaboration', project.collaboration],
    ['Role', project.role],
    ['Timeline', project.timeline],
    ['Tools', project.tools],
    ['Status', project.status],
  ].filter(([, value]) => hasText(value))
  const hasOverview = hasText(project.overview)

  return (
    <Box
      component="article"
      sx={{ width: '100%', maxWidth: 900, boxSizing: 'border-box', mx: 'auto', px: { xs: 2, md: 4 }, pt: 6, pb: 10, textAlign: 'left' }}
    >
      {onBack && (
        <Button startIcon={<ArrowBackIcon />} onClick={onBack} sx={{ mb: 3 }}>
          Back to projects
        </Button>
      )}

      <Box sx={{ textAlign: 'center' }}>
        <Typography
          ref={headingRef}
          tabIndex={-1}
          component="h1"
          variant="h3"
          sx={{ fontWeight: 700, color: 'primary.main', textAlign: 'center' }}
        >
          {project.title}
        </Typography>
        {hasText(project.description) && <Typography sx={{ mt: 1 }}>{project.description}</Typography>}
      </Box>

      {gallery.length > 0 && <ProjectGallery key={projectId} images={gallery} />}

      {(facts.length > 0 || hasOverview) && (
        <Box sx={{
          display: 'grid',
          gridTemplateColumns: facts.length && hasOverview
            ? { xs: '1fr', sm: 'minmax(0, 2fr) minmax(0, 3fr)' }
            : '1fr',
          gap: 3, mt: 4, py: 2, borderBlock: '1px solid', borderColor: 'divider',
        }}>
          {facts.length > 0 && (
            <Box component="dl" sx={{ m: 0, display: 'grid', gap: 1 }}>
              {facts.map(([label, value]) => (
                <Box key={label}>
                  <Typography component="dt" variant="body2" sx={{ fontWeight: 700 }}>{label}</Typography>
                  <Typography component="dd" sx={{ m: 0 }}>{value}</Typography>
                </Box>
              ))}
            </Box>
          )}
          {hasOverview && (
            <Box component="section">
              <Typography component="h2" variant="h6">Overview</Typography>
              <Typography sx={{ mt: 0.5, lineHeight: 1.6 }}>{project.overview}</Typography>
            </Box>
          )}
        </Box>
      )}

      {links.length > 0 && (
        <Box component="section" sx={{ mt: 3 }}>
          <Typography component="h2" variant="h6">Links</Typography>
          <Box component="ul" sx={{ mt: 0.5, mb: 0, pl: 3 }}>
            {links.map(({ label, url }) => (
              <li key={url}><Link href={url} target="_blank" rel="noopener noreferrer">{label}</Link></li>
            ))}
          </Box>
        </Box>
      )}

      {embeds.map((embed) => <ProjectEmbed key={embed.src} embed={embed} />)}

      {project.sections?.map((section) => {
        const images = (section.images ?? []).filter((image) => hasText(image?.src))
        const hasBody = hasText(section.body) || hasText(section.contribution)
        if (!hasBody && !images.length) return null

        return (
          <Box component="section" key={section.heading} sx={{ mt: 5 }}>
            <Typography component="h2" variant="h6" sx={{ mb: 1.5 }}>{section.heading}</Typography>
            <Box sx={{
              display: 'grid',
              gridTemplateColumns: images.length && hasBody
                ? { xs: '1fr', sm: 'minmax(0, 1fr) minmax(0, 1fr)' }
                : '1fr',
              gap: 2,
            }}>
              {images.length > 0 && (
                <Box sx={{ display: 'grid', gap: 2 }}>
                  {images.map((image) => (
                    <ProjectImage key={image.id ?? image.src + image.caption} image={image} />
                  ))}
                </Box>
              )}
              {hasBody && (
                <Box>
                  {hasText(section.body) && (
                    <Typography sx={{ lineHeight: 1.65, whiteSpace: 'pre-line' }}>{section.body}</Typography>
                  )}
                  {hasText(section.contribution) && (
                    <Box sx={{ mt: hasText(section.body) ? 2 : 0 }}>
                      <Typography component="h3" sx={{ fontWeight: 700 }}>My contribution</Typography>
                      <Typography sx={{ lineHeight: 1.65 }}>{section.contribution}</Typography>
                    </Box>
                  )}
                </Box>
              )}
            </Box>
          </Box>
        )
      })}

      {onBack && (
        <>
          <Divider sx={{ mt: 6, mb: 2 }} />
          <Button startIcon={<ArrowBackIcon />} onClick={onBack}>Back to projects</Button>
        </>
      )}
    </Box>
  )
}
