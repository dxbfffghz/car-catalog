import { AppBar, Toolbar, Typography, IconButton } from '@mui/material'
import { Link } from 'react-router-dom'
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar'
import AddIcon from '@mui/icons-material/Add'
import HomeIcon from '@mui/icons-material/Home'

function Navbar() {
  return (
    <AppBar position="static" sx={{ backgroundColor: '#c9a87c' }}>
      <Toolbar>
        <DirectionsCarIcon sx={{ mr: 2 }} />
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Car Catalog
        </Typography>
        <IconButton color="inherit" component={Link} to="/">
          <HomeIcon />
        </IconButton>
        <IconButton color="inherit" component={Link} to="/add">
          <AddIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar