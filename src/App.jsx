import style from './App.module.css'
import Navbar from "./components/Navbar"
import {Routes,Route} from 'react-router'
import Landing from './pages/Landing'
import Room from './pages/Room'
import About from './pages/About'
import Contact from './pages/Contact'
import Footer from './components/Footer'
import Login from './pages/user/Login'
import Register from './pages/user/Register'

export default () => {
  return <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Landing/>}/>
      <Route path='/room' element={<Room/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/login' element={<Login/>} />
      <Route path='/register' element={<Register/>} />
    </Routes>

    <Footer/>
  </>
}