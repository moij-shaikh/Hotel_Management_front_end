import style from './App.module.css'
import { Routes, Route } from 'react-router'

import Landing from './pages/landing_page/Landing'
import Room from './pages/room_page/Room'
import About from './pages/about_page/About'
import Contact from './pages/contact_page/Contact'


import AdminBooking from "./pages/admin/booking/Booking"
import AdminPayment from "./pages/admin/payment/Payments"
import AdminUser from "./pages/admin/users/Users"
import AdminRoom from './pages/admin/Room/Rooms'
import AdminLogin from './pages/admin/Login'
import Dashboard from "./pages/admin/Dashboard"
import AdminAddRoom from "./pages/admin/Room/AddRoom"
import AdminEditRoom from "./pages/admin/Room/EditRoom"
import AdminBookingDetails from "./pages/admin/booking/BookingDetails"


import PageLayout from './Layout/PageLayout'
import UserLayout from './Layout/UserLayout'
import AdminLayout from './Layout/AdminLayout'


import Home from './pages/user/Home'
import MyBookings from './pages/user/MyBookings'
import BookRoom from './pages/user/BookRoom'
import Login from './pages/user/Login'
import Register from './pages/user/Register'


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
        </Route>
        <Route element={<UserLayout />}>
          <Route path='/user/home' element={<Home />} />
          <Route path='/user/booking' element={<MyBookings/>} />
          <Route path='/user/room' element={<Room/>}/>
          <Route path="/user/room/book" element={<BookRoom/>}/>
        </Route>
        <Route element={<AdminLayout/>}>
          <Route path='/admin/login' element={< AdminLogin />} />
          <Route path='/admin/dashboard' element={<Dashboard />} />
          <Route path='/admin/room' element={<AdminRoom />} />
          <Route path='/admin/user' element={<AdminUser />} />
          <Route path='/admin/payment' element={<AdminPayment />} />
          <Route path='/admin/booking' element={<AdminBooking/> } />
          <Route path='/admin/add/room' element={<AdminAddRoom/>}/>
          <Route path='/admin/edit/room' element={<AdminEditRoom/>}/>
          <Route path='/admin/booking/details' element={<AdminBookingDetails/>}/>

        </Route>
      </Routes>
    </main>

  </>
}
