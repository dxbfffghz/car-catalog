import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchCars, updateCar } from '../api/cars'
import { TextField, Button, Box, Typography } from '@mui/material'

function EditCar() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: cars } = useQuery({
    queryKey: ['cars'],
    queryFn: fetchCars,
  })

  const car = cars?.find((c) => c.id === Number(id))

  // Добавляем ВСЕ поля, включая color, year, price
  const [brand, setBrand] = useState(car?.brand || '')
  const [model, setModel] = useState(car?.model || '')
  const [color, setColor] = useState(car?.color || '')
  const [year, setYear] = useState(car?.year || 2024)
  const [price, setPrice] = useState(car?.price || 0)

  const mutation = useMutation({
    mutationFn: () => updateCar(Number(id), { brand, model, color, year, price }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] })
      navigate('/')
    },
  })

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Edit Car
      </Typography>

      <TextField
        fullWidth
        margin="dense"
        label="Brand"
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
      />
      <TextField
        fullWidth
        margin="dense"
        label="Model"
        value={model}
        onChange={(e) => setModel(e.target.value)}
      />
      {/* Новые поля */}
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
      />
      <TextField
        fullWidth
        margin="dense"
        label="Price"
        type="number"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
      />

      <Button
        onClick={() => mutation.mutate()}
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
      >
        Save
      </Button>
    </Box>
  )
}

export default EditCar