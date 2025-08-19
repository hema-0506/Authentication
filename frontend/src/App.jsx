import React from 'react'
import Signup from './Signup.jsx'
import Login from './Login.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Success from './Success.jsx'

const App = () => {
  return (
    <div className='bg-emerald-700 h-screen w-screen'>
      <BrowserRouter>
      <Routes>
        <Route path='/register' element={<Signup/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/success' element={<Success/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App