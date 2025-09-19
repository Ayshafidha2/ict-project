import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React, { useState } from 'react'
import axios from 'axios'
import { Navigate, useNavigate } from 'react-router-dom'

const View = () => {
  var [emp, setEmp] = useState([])
  var navigate=useNavigate()
  axios.get("http://localhost:3004/view")
    .then((res) => {
      setEmp(res.data)
    })
  const Delete = (id) => {
    axios.delete(`http://localhost:3004/remove/${id}`)
      .then((res) => {
      alert(res.data)
    })
  }
  const Update = (val) => {
    navigate("/Add", { state: { val } })
  }
  return (
      <div>
          <h1>Employee Table</h1>
          <TableContainer>
              <Table border="2">
                  <TableHead>
                  <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Age</TableCell>
                        <TableCell>Department</TableCell>
                        <TableCell>Salary</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {emp.map((val) => {
          
                return (
                  <TableRow>
                    <TableCell>{val.Name}</TableCell>
                    <TableCell>{val.Age}</TableCell>
                    <TableCell>{val.Dept} </TableCell>
                    <TableCell>{val.Sal}</TableCell>
                    <Button variant="contained" color="error" onClick={() => Delete(val._id)}>Delete
                      
                    </Button>
                    &nbsp;
                    
                    <Button variant='contained' onClick={()=>Update(val)}>update</Button>
                  </TableRow>
                )
              })}
              
                     </TableBody>
                  </Table>
          </TableContainer>

    </div>
  )
}

export default View