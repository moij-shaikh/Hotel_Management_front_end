import Navbar from "../components/navbar/Navbar"
import { Outlet, Navigate } from "react-router"

import authStore from "../store/authStore"

export default ()=>{
    const logout=authStore((s)=>s.logout)
    const isLoggedIn=authStore((s)=>s.isLoggedIn)
    if(!isLoggedIn){
        return <Navigate to="/login" replace />
    }
    function MakeLogout(){
        logout()
    }

    const urls=[
        ["/user/home","Home"],
        ["/user/room","Room"],
        ["/user/booking","Booking"],
    ]
    return <>
    <Navbar urls={urls} page_type="user" make_logout={MakeLogout}/>
    <Outlet/>
    </>
}