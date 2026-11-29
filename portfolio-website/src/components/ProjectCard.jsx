import { Button, Card, CardActionArea, CardActions, CardContent, CardMedia, Typography, Divider  } from '@mui/material'

export const CARD_WIDTH = 350;

export default function ProjectCard({ title, context, description, media, onClick }) {

    const tags = ["HCI", ]

    return (  
        <Card sx={{     
          maxWidth: CARD_WIDTH,
          borderRadius: 10,           
          overflow: 'hidden',          
          bgcolor: 'var(--card)',
          border: '4px solid',
          borderColor: 'common.white',
          boxShadow: 'var(--shadow-lift)' }}>
          <CardActionArea onClick={onClick} sx={{ maxWidth: CARD_WIDTH, borderRadius: 10}}>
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
          <CardContent sx={{ pt: 1 }}>
            <Typography variant="h5" component="h3" align="center" sx={{ lineHeight: 1.2, opacity: 1}}>
              {title}
            </Typography>
            <Divider sx={{ mt: 0.5, mb: 1 }} /> 
            <Typography gutterBottom component="p" align="left">
              {context}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary'}} align="left">
              {description}
            </Typography>
          </CardContent>
          </CardActionArea>
        </Card>   
  )
}