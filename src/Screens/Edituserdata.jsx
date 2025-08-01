import { Button, Paper, TextField } from '@mui/material'
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

function Edituserdata() {

const { id } = useParams();
  const [singleUserData, setSingleUserData] = useState({});

  const navigate = useNavigate();

console.log(id);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/users/${id}`)
      .then((response) => {
        setSingleUserData(response.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleuserdata = () => {
    axios
      .put(`http://localhost:3000/users/${id}`, singleUserData)
      .then(() => {
        alert("edit user successfully...");
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
      });
  };





  return (
 <Paper elevation={2}  sx={{marginTop:"30px",padding:"10px"}}>

<center><h1>Edit User Data</h1></center>

<TextField  onChange={(e)=>{
    setSingleUserData({...singleUserData,name:e.target.value})
  }} sx={{marginBottom:"10px"}} fullWidth id="outlined-basic" label="Enter your name"  variant="outlined" /><br />
<TextField  onChange={(e)=>{
    setSingleUserData({...singleUserData,email:e.target.value})
  }} sx={{marginBottom:"10px"}} fullWidth id="outlined-basic" label="Enter your email" variant="outlined" /><br />
<TextField vonChange={(e)=>{
    setSingleUserData({...singleUserData,username:e.target.value})
  }} sx={{marginBottom:"10px"}} fullWidth id="outlined-basic" label="Enter username" variant="outlined" />
<TextField  onChange={(e)=>{
    setSingleUserData({...singleUserData,phone:e.target.value})
  }} sx={{marginBottom:"10px"}} fullWidth id="outlined-basic" label="Enter your phone number" variant="outlined" />
 <center><Button onClick={handleuserdata} variant="contained">Edit Data</Button></center>

 </Paper>
  )
}

export default Edituserdata;
