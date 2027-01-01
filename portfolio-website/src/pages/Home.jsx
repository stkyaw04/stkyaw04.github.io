
import { Box, Typography } from '@mui/material'
import placeholder from '../assets/placeholder.png'
import image1 from '../assets/home/1.jpeg'
import image2 from '../assets/home/2.jpeg'
import image3 from '../assets/home/3.png'
import image4 from '../assets/home/4.jpeg'
import image5 from '../assets/home/5.jpeg'
import image6 from '../assets/home/6.jpeg'
import image7 from '../assets/home/7.jpeg'
import image8 from '../assets/home/8.jpeg'



// Replace these paths with your own images
const topImages = [
  image1,
  image2,
  image3,
  image4
]

const bottomImages = [
  image5,
  image6,
  image7,
  image8
]

// Reusable image banner

function ImageBanner({ images }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
        gridTemplateRows: 'minmax(0, 1fr)',
        gap: 0,
        width: '100%',
        height: '100%',
        minHeight: 0,
        minWidth: 0,
        flex: '1 1 0',
        overflow: 'hidden',
      }}
    >
      {images.map((src, index) => (
        <Box
          key={index}
          component="img"
          src={src}
          alt={`Gallery image ${index + 1}`}
          sx={{
            width: '100%',
            height: '100%',
            minWidth: 0,
            minHeight: 0,
            display: 'block',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
      ))}
    </Box>
  )
}


export default function Home() {
  return (
    <Box
      component="section"
      aria-labelledby="intro-heading"
      sx={{
        width: '100%',
        height: '100%',
        minHeight: 0,
        overflow: 'hidden',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        p: 0,
        m: 0,
        overflow: 'hidden',
      }}
    >
      {/* TOP IMAGE BANNER */}
      <ImageBanner images={topImages} />

      {/* INTRODUCTION */}
      <Box
        sx={{
          display: 'flex',
          minHeight: 0,
          alignItems: 'center',
          justifyContent: 'center',
          gap: { xs: 3, md: 6 },
          width: '100%',
          boxSizing: 'border-box',
          px: 0,
          py: { xs: 3, md: 4 },
          flexWrap: { xs: 'wrap', md: 'nowrap' },
        }}
      >
        {/* INTRO TEXT */}
        <Box sx={{ maxWidth: 1000 }}>
          <Typography
            id="intro-heading"
            variant="h4"
            component="h2"
            sx={{
              fontWeight: 600,
              lineHeight: 1.15,
            }}
          >
            Mingalabar!
          </Typography>

          <Typography sx={{ mt: 2, lineHeight: 1.8 }}>
            I'm a senior at Macalester College studying Computer Science
            and English, originally from Myanmar.
          </Typography>

          <Typography sx={{ mt: 2, lineHeight: 1.8 }}>
            I'm curious about how people interact with technology and
            how we can make those interactions a little more intuitive,
            accessible, and fun. From writing code to tinkering with
            hardware, I enjoy turning ideas into things that make a
            difference.
          </Typography>

          <Typography sx={{ mt: 2, lineHeight: 1.8 }}>
            Take a look at my projects, writing and research using the
            menu, or reach out to me using the links below!
          </Typography>

        </Box>
      </Box>

      {/* BOTTOM IMAGE BANNER */}
      <ImageBanner images={bottomImages} />
    </Box>
  )
}
