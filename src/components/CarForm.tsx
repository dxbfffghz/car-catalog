import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addCar } from '../api/cars'

import {
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
} from '@mui/material'

function CarForm() {
  const queryClient = useQueryClient()

  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [color, setColor] = useState('')
  const [year, setYear] = useState(2024)
  const [price, setPrice] = useState(0)

  const mutation = useMutation({
    mutationFn: addCar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] })
      // Сбрасываем форму
      setBrand('')
      setModel('')
      setColor('')
      setYear(2024)
      setPrice(0)
    },
  })

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    mutation.mutate({
      brand,
      model,
      color,
      year,
      price,
      owner_id: 1, // Временно — первого владельца
    })
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ maxWidth: 500, mx: 'auto', p: 3 }}
    >
      <TextField
        fullWidth
        margin="dense"
        label="Brand"
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
        required
      />
      <TextField
        fullWidth
        margin="dense"
        label="Model"
        value={model}
        onChange={(e) => setModel(e.target.value)}
        required
      />
      <TextField
        fullWidth
        margin="dense"
        label="Color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />
      <TextField
        fullWidth
        margin="dense"
        label="Year"
        type="number"
        value={year}
        onChange={(e) => setYear(Number(e.target.value))}
        required
      />
      <TextField
        fullWidth
        margin="dense"
        label="Price"
        type="number"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
        required
      />

      {mutation.isError && (
        <Alert severity="error" sx={{ mt: 2 }}>
          Error adding car
        </Alert>
      )}

      {mutation.isSuccess && (
        <Alert severity="success" sx={{ mt: 2 }}>
          Car added successfully!
        </Alert>
      )}

      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        disabled={mutation.isPending}
        startIcon={mutation.isPending ? <CircularProgress size={20} /> : null}
      >
        {mutation.isPending ? 'Adding...' : 'Add Car'}
      </Button>
    </Box>
  )
}

export default CarForm