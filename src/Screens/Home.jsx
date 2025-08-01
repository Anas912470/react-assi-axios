import { Box } from '@mui/material'
import React, { useEffect, useState } from 'react'
import BasicTable from './Table/Table'
import axios from 'axios'

export default function Home() {

    let [userdata,setuserdata]=useState([])

useEffect(()=>{
    axios.get("http://localhost:3000/users")
    .then((res)=>{
setuserdata(res.data)
    }
    )
    .catch(()=>{
        console.log(err)
    })
},[])



  return (
    <Box>
        <BasicTable userdata={userdata}/>
    </Box>
  )
}
