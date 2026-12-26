import Navbar from "../pages/user/Navbar"
import { Outlet, Navigate } from "react-router"

import authStore from "../store/authStore"

export default ()=>{
    const isLoggedIn=authStore((s)=>s.isLoggedIn)
    if(!isLoggedIn){
        return <Navigate to="/login" replace />
    }
    return <>
    <Navbar/>
    <Outlet/>
    </>
}