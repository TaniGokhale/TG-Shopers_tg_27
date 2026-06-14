import React from 'react'
 import {Routes, Route} from "react-router-dom"
import Home from '../pages/Home'
import Mens from '../pages/Mens'
import Womens from '../pages/Women'
import Kids from '../pages/Kids'
import Others from '../pages/Others'
import Admin from './Admin'
import User from './User'
import Dashboard from './Dashboard'
   import Cart from "./Cards";
export default function Allroutes() {
  return (
    
<Routes>
    <Route path="/" element={<Dashboard />} />
     <Route path="/User" element={<User/>} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/home" element={<Home />} />
        <Route path='/Mens' element={<Mens/>}/>
        < Route path='/Womens' element={<Womens/>}/>
        <Route path='/Kids' element={<Kids/>}/>
        <Route path='/Others' element={<Others/>}/>
     

<Route path="/cart" element={<Cart />} />
        

          
    </Routes>

  )
}
