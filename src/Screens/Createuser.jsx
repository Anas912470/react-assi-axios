import { Box, Button, Input, Paper, TextField } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Createuser() {
let navigate=useNavigate()

let [createuerdata,setcreateuserdata]=useState({
  name:"",
  username:"",
  email:"",
  phone:""
})

let handleuser=()=>{
axios.post("http://localhost:3000/users",createuerdata)
.then((res)=>{alert("CreateUser Succesfully... ")
navigate("/")
})
.catch((err)=>{
  console.log(err)
})
}


  return (
<>

<Paper elevation={2}  sx={{marginTop:"30px",padding:"10px"}}>
  <center>
    <h1>Create User</h1> </center>
  <TextField onChange={(e)=>{
    setcreateuserdata({...createuerdata,name:e.target.value})
  }}  sx={{marginBottom:"10px"}} fullWidth label="Enter your name" variant="outlined"/>
    <TextField onChange={(e)=>{
    setcreateuserdata({...createuerdata,email:e.target.value})
  }} sx={{marginBottom:"10px"}} fullWidth label="Enter your Email" variant="outlined"/>
      <TextField onChange={(e)=>{
    setcreateuserdata({...createuerdata,username:e.target.value})
  }} sx={{marginBottom:"10px"}} fullWidth label="Enter user name" variant="outlined"/>
        <TextField onChange={(e)=>{
    setcreateuserdata({...createuerdata,phone:e.target.value})
  }} sx={{marginBottom:"10px"}} fullWidth label="Enter your phone number" variant="outlined"/>
        <center><Button onClick={handleuser} variant="contained">Create User</Button></center>
 
</Paper>
</>      
      
  )
}
