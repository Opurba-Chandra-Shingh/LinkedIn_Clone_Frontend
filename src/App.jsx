
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { useContext } from 'react'
import { userDataContext } from './context/UserContext'

function App() {

  const {currentUser} = useContext(userDataContext);

  return (
    <Routes>
      <Route path='/' element={currentUser?<Home/>:<Navigate to="/login" />}/>
      <Route path='/login' element={currentUser?<Navigate to="/" />:<Login/>}/>
      <Route path='/signup' element={currentUser?<Navigate to="/" />:<Signup/>}/>
    </Routes>
  )
}

export default App
