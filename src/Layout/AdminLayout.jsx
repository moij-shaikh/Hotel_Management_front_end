import {Outlet} from "react-router"
import Navbar from "../pages/admin/Navbar"
export default ()=>{
    return <>
    <Navbar/>
    <Outlet/>
    </>
}
