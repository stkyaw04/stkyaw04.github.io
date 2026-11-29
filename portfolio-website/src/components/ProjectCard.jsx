import { Button, Card, CardActionArea, CardActions, CardContent, CardMedia, Typography  } from '@mui/material'

export const CARD_WIDTH = 345;

export default function ProjectCard({ title, context, description, media, onClick }) {

    const tags = ["HCI", ]

    return (
      
        <Card sx={{     
          maxWidth: CARD_WIDTH,
          borderRadius: 10,           
          overflow: 'hidden',          
          bgcolor: 'var(--card)',
          border: '2px solid',
          borderColor: '#24829d',
          boxShadow: 'var(--shadow-lift)' }}>
          <CardActionArea sx={{ maxWidth: CARD_WIDTH, borderRadius: 10}}>
          <CardMedia
            component="img"
            height="200"
            image={media}
            sx={{
              aspectRatio: '8 / 5',
              objectFit: 'cover',
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="h3" align="left">
              {title}
            </Typography>
            <Typography gutterBottom variant="subtitle1" component="p" align="left">
              {context}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }} align="left">
              {description}
            </Typography>
          </CardContent>
          </CardActionArea>
        </Card>
      
  )
}