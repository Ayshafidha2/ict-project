import React from 'react'
import { AppBar, Toolbar, IconButton, Button } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
      <AppBar position="fixed">
        <Toolbar>
        
          <h3 style={{ flexGrow: 1 }}>EMPY</h3>

          <Link to="/add" style={{ textDecoration: 'none' }}>
            <Button variant="contained">Add</Button>
          </Link>
          &nbsp;

          <Link to="/view">
            <Button variant="contained">View</Button>
                  </Link>

          





                  
                  
                  
        </Toolbar>
      </AppBar>

      <Toolbar />
    </>
  )
}

export default Navbar
