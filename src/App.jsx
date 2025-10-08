import React from 'react'
import Home from './pages/Home/Home'
import UserDetails from './pages/UserDetails/UserDetails'
import {UsersProvider} from './contexts/UsersContext'
import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <UsersProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:id" element={<UserDetails/>}/>
      </Routes>
    </UsersProvider>
  )
}

export default App
