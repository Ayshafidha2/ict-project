
import { Button, TextField } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Add = () => {
var[input,setinput]=useState({Name:"",Age:"",Dept:"",Sal:""}) 
  var navigate = useNavigate() 
  var location = useLocation()
  console.log(location.state)

  const inputHandler = (e) => {
    setinput({...input,[e.target.name]:e.target.value})
    console.log(input)
    
  }
  const submitHandler = () => {
    if (location.state !== null) {
      //update
      axios.put("http://localhost:3004/update/" + location.state.val._id, input)
        .then((res) => {
          alert(res.data)
          navigate("/view")
        })
    }
    else {
      axios.post('http://localhost:3004/add', input)
        .then((res) => {
          alert(res.data)
          navigate("/view")
        })
    }
  }
  if (location.state !== null) {
    useEffect(() => {
      setinput({
        ...input,
        Name: location.state.val.Name,
        Age: location.state.val.Age,
        Dept: location.state.val.Dept,
        Sal: location.state.val.Sal
      })
    }, [])
  }
  return (
      <div>
          <h1>Add FORM</h1>
          <TextField label="Name" variant='filled' name='Name' value={input.Name} onChange={inputHandler}  />
          <br /><br />
          <TextField label="Age" variant='filled' name='Age' value={input.Age} onChange={inputHandler} />
          <br /><br />
          <TextField label="Department" variant='filled' name='Dept' value={input.Dept} onChange={inputHandler}  />
          <br /><br />
      <TextField label="Salary" variant='filled' name='Sal' value={input.Sal} onChange={inputHandler} />
          <br /><br />
          <Button variant='contained' onClick={submitHandler}>Submit</Button>
          
         </div>
  )
}

export default Add