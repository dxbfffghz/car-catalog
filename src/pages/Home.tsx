import { useQuery } from '@tanstack/react-query'
import { fetchCars } from '../api/cars'
import CarList from '../components/CarList'
import { Container, Typography, CircularProgress, Alert } from '@mui/material'

function Home() {
  const { isLoading, isError } = useQuery({
    queryKey: ['cars'],
    queryFn: fetchCars,
  })

  if (isLoading) {
    return (
      <Container sx={{ mt: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography>Loading cars...</Typography>
      </Container>
    )
  }

  if (isError) {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="error">Error loading cars</Alert>
      </Container>
    )
  }

  return (
     <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        All Cars
      </Typography>
      <CarList />   {/* ← БЕЗ props! CarList сам загружает данные */}
    </Container>
  )
}

export default Home