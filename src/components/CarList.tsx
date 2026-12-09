import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchCars, deleteCar } from '../api/cars'
import { DataGrid, type GridColDef, type GridCellParams } from '@mui/x-data-grid'
import {
  Container,
  CircularProgress,
  Alert,
  Button,
  Snackbar,
  IconButton,
  Tooltip,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import type { Car } from '../api/cars'
import { useNavigate } from 'react-router-dom'

function CarList() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')

  const { data, isLoading, isError } = useQuery<Car[]>({
    queryKey: ['cars'],
    queryFn: fetchCars,
  })

  const mutation = useMutation({
    mutationFn: deleteCar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] })
      setSnackbarMessage('Car deleted successfully!')
      setSnackbarOpen(true)
    },
    onError: () => {
      setSnackbarMessage('Error deleting car')
      setSnackbarOpen(true)
    },
  })

  const exportCSV = () => {
    if (!data || data.length === 0) return
    const headers = ['ID', 'Brand', 'Model', 'Color', 'Year', 'Price']
    const rows = data.map((car) => [car.id, car.brand, car.model, car.color, car.year, car.price])
    const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'cars.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 80 },
    { field: 'brand', headerName: 'Brand', width: 150 },
    { field: 'model', headerName: 'Model', width: 150 },
    { field: 'color', headerName: 'Color', width: 120 },
    { field: 'year', headerName: 'Year', width: 100 },
    { field: 'price', headerName: 'Price', width: 130 },
    {
      field: 'edit',
      headerName: '',
      width: 80,
      sortable: false,
      filterable: false,
      renderCell: (params: GridCellParams) => (
        <Tooltip title="Edit car">
          <IconButton
            color="primary"
            onClick={() => navigate(`/edit/${params.row.id}`)}
          >
            <EditIcon />
          </IconButton>
        </Tooltip>
      ),
    },
    {
      field: 'delete',
      headerName: '',
      width: 80,
      sortable: false,
      filterable: false,
      renderCell: (params: GridCellParams) => (
        <Tooltip title="Delete car">
          <IconButton
            color="error"
            onClick={() => mutation.mutate(params.row.id)}
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      ),
    },
  ]

  if (isLoading) return <CircularProgress />
  if (isError) return <Alert severity="error">Error loading cars</Alert>

  return (
    <Container sx={{ mt: 4 }}>
      <Button variant="contained" color="success" sx={{ mb: 2 }} onClick={exportCSV}>
        Export CSV
      </Button>

      <div style={{ height: 500, width: '100%' }}>
        <DataGrid
          rows={data || []}
          columns={columns}
          getRowId={(row: Car) => row.id}
          disableRowSelectionOnClick
        />
      </div>

      <Snackbar open={snackbarOpen} autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}>
        <Alert onClose={() => setSnackbarOpen(false)} severity="success">
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  )
}

export default CarList