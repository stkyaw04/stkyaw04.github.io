import {Paper, Typography, Box, Link} from '@mui/material'
import EmailIcon from '@mui/icons-material/Email'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import GitHubIcon from '@mui/icons-material/GitHub'

const links = [
  {
    label: 'Email',
    href: 'mailto:skyaw@macalester.edu',
    icon: <EmailIcon fontSize="small" />,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/su-thiri-kyaw',
    icon: <LinkedInIcon fontSize="small" />,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/stkyaw04',
    icon: <GitHubIcon fontSize="small" />,
  },
]

export default function NameBanner() {
    return (
        <Paper elevation={3} square sx={{ zIndex: 2 }}>
            {/* CONTACT LINKS */}
            <Box
                sx={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'left',
                columnGap: 3,
                rowGap: 1,
                }}
            >
                <Typography variant="h4" sx={{ color: 'text.primary', fontWeight: 'bold', textAlign: 'left', p: 2 }}>
                    SU THIRI KYAW
                </Typography>
                {links.map(({ label, href, icon }) => {
                const external = href.startsWith('http')

                return (
                    <Link
                    key={label}
                    href={href}
                    underline="hover"
                    {...(external && {
                        target: '_blank',
                        rel: 'noopener noreferrer',
                    })}
                    sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.75,
                        fontWeight: 500,
                    }}
                    >
                    {icon}
                    {label}
                    </Link>
                )
                })}
            </Box>
        </Paper>
    )
}