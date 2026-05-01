import { useEffect, useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import RegistrationForm from './User/RegistrationForm'
import ShowUserData from './User/ShowUserData';
function App() {
  const [count, setCount] = useState(0)
  return (
    <>
    <Routes>
      <Route path='/' element={<RegistrationForm/>}/>
      <Route path='/update/:id' element={<RegistrationForm/>}/>
      <Route path='/viewdata' element={<ShowUserData/>}/>
    </Routes>
    </>
  )
}

export default App
