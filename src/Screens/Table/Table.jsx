import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { useNavigate } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';


export default function BasicTable({userdata}) {

  let navigate = useNavigate()

  return (
<>
<button onClick={()=>{
  navigate("/createuser")
}} style={{color:"green",padding:"5px",margin:"5px",float:"right"}}>Create User</button>
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell align="center">ID</TableCell>
            <TableCell align="center">Name</TableCell>
            <TableCell align="center">Email</TableCell>
            <TableCell align="center">USername</TableCell>
            <TableCell align="center">Phone</TableCell>
            <TableCell align="center">Action</TableCell>

          </TableRow>
        </TableHead>
        <TableBody>
          {userdata.map((e,i) => (
              <TableRow
              key={e.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
              <TableCell align="center">{e.id}</TableCell>
              <TableCell component="th" align="center" scope="row">
                {e.name}
              </TableCell>
              <TableCell align="center">{e.email}</TableCell>
              <TableCell align="center">{e.username}</TableCell>
              <TableCell align="center">{e.phone}</TableCell>
              <TableCell align="center">{<EditIcon onClick={()=>{
                navigate(`/Edituserdata/${e.id}`)
              }} />}{<DeleteIcon/>}</TableCell>
              
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
                </>
  );
}
