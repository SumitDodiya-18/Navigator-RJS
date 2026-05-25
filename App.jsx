import React from 'react'
import Nav from './Components/Nav'
import UserData from './Components/UserData'
import Home from './Components/Home'
import './App.css'
import { Link , Route, Routes } from 'react-router-dom'

const App = () => {
  return (
<>
    <div>
      <Nav/>
    </div>

    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/data' element={<UserData/>}/>
      </Routes>
    </div>
</> 
 )
}

export default App