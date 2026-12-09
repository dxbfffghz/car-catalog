import CarForm from '../components/CarForm'
import { Container, Typography } from '@mui/material'

function AddCar() {
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Add New Car
      </Typography>
      <CarForm />
    </Container>
  )
}

export default AddCar