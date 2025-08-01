import react from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Screens/Home'
import Createuser from './Screens/Createuser'
import Edituserdata from './Screens/Edituserdata'

function App() {

  return (
    <>
   <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/createuser" element={<Createuser/>}/>
    <Route path="/Edituserdata/:id" element={<Edituserdata/>}/>


   </Routes>
    </>
  )
}

export default App
