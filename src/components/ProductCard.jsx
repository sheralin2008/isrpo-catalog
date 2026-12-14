import { Card, CardContent, Typography } from '@mui/material';


export default function ProductCard({
  title,
  descriprion,
  price,
}){
  return(
    <Card sx={{width: 300}}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {title}
        </Typography>

         <Typography color="text.secondary">
          {descriprion}
        </Typography>
         <Typography variant="h5" gutterBottom>
          {price}
        </Typography>

      </CardContent>
    </Card>
  )
}