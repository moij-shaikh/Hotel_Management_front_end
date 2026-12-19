import style from './App.module.css'
import Navbar from "./components/Navbar"
import { Routes, Route } from 'react-router'
import Landing from './pages/Landing'
import Room from './pages/Room'
import About from './pages/About'
import Contact from './pages/Contact'
import Footer from './components/Footer'
import Login from './pages/user/Login'
import Register from './pages/user/Register'
import AdminLogin from './pages/admin/Login'

import PageLayout from './Layout/PageLayout'
import UserLayout from './Layout/UserLayout'
import Home from './pages/user/Home'
import MyBookings from './pages/user/MyBookings'
import MyProfile from './pages/user/Profile'
export default () => {
  return <>
    <main className={style.main_content}>
      <Routes>
        <Route element={<PageLayout />}>
          <Route path='/' element={<Landing />} />
          <Route path='/room' element={<Room />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/admin/login' element={< AdminLogin />} />
        </Route>
        <Route element={<UserLayout />}>
          <Route path='/dashboard' element={<Home />} />
          <Route path='/booking' element={<MyBookings/>} />
          <Route path='/profile' element={<MyProfile/>}/>
        </Route>
      </Routes>
    </main>

  </>
}