import { Container, Typography, Button } from '@mui/material'
import { Link } from 'react-router-dom'

function PageNotFound() {
  return (
    <Container sx={{ mt: 8, textAlign: 'center' }}>
      <Typography variant="h2">404</Typography>
      <Typography variant="h5" gutterBottom>
        Page Not Found
      </Typography>
      <Button component={Link} to="/" variant="contained">
        Go Home
      </Button>
    </Container>
  )
}

export default PageNotFound