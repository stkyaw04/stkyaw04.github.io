import { Box, Link, Typography } from '@mui/material'
import EmailIcon from '@mui/icons-material/Email'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import GitHubIcon from '@mui/icons-material/GitHub'
import portrait from '../assets/portrait.png' // EDIT: swap for your own photo

// Put this file at src/pages/Home.jsx
// Everything marked EDIT is placeholder text for you to replace.

// EDIT: your real links. Add or remove entries freely.
const links = [
  { label: 'Email', href: 'mailto:skyaw@macalester.edu', icon: <EmailIcon /> },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/your-name', icon: <LinkedInIcon /> },
  { label: 'GitHub', href: 'https://github.com/your-username', icon: <GitHubIcon /> },
]

export default function Home() {
  return (
    <Box
      component="section"
      aria-labelledby="intro-heading"
      sx={{
        width: '100%',
        boxSizing: 'border-box',
        maxWidth: 1000,
        mx: 'auto',
        px: { xs: 2, md: 4 },
        pt: { xs: 5, md: 10 },
        pb: 10,
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 360px) minmax(0, 1fr)' },
        gap: { xs: 4, md: 8 },
        alignItems: 'center',
        textAlign: 'left',
      }}
    >
      <Box
        component="img"
        src={portrait}
        alt="Su Thiri Kyaw" // EDIT: describe your photo
        sx={{
          width: '100%',
          maxWidth: 360,
          aspectRatio: '4 / 5',
          objectFit: 'cover',
          borderRadius: 6,
          boxShadow: 'var(--shadow-lift)',
        }}
      />

      <Box>
        <Typography
          id="intro-heading"
          variant="h4"
          component="h2"
          sx={{ fontWeight: 700, lineHeight: 1.15 }}
        >
          {/* EDIT: your greeting */}
          Mingalabar!
        </Typography>

        {/* EDIT: two or three short paragraphs about you */}
        <Typography sx={{ mt: 2, maxWidth: 520, lineHeight: 1.7 }}>
          I&rsquo;m a senior at Macalester College studying Computer Science and English, originally from Myanmar.

          I&rsquo;m curious about how people interact with technology and how we can make those interactions a little more intuitive, accessible, and fun. From writing code to tinkering with hardware, I enjoy turning ideas into things that make a difference.
        </Typography>
        <Typography sx={{ mt: 2, maxWidth: 520, lineHeight: 1.7 }}>
          Take a look at my projects, writing and research using the menu above, or reach out to me using the links below!
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1, mt: 3 }}>
          {links.map(({ label, href, icon }) => {
            const external = href.startsWith('http')
            return (
              <Link
                key={label}
                href={href}
                underline="hover"
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, fontWeight: 500 }}
              >
                {icon}
                {label}
              </Link>
            )
          })}
        </Box>
      </Box>
    </Box>
  )
}