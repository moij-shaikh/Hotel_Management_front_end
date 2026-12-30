import {Outlet,useNavigate} from "react-router"
import Navbar from "../components/navbar/Navbar"
import admin_auth from "../store/admin_auth"
export default ()=>{
    const logout=admin_auth((s)=>s.logout)
    const navigate=useNavigate()
    function MakeLogout(){
        alert("admin")
        logout()
        navigate("/admin/login")
        return
    }
    const urls=[
        ['/admin/dashboard','Home'],
        ['/admin/user','Users'],
        ['/admin/room','Room'],
        ['/admin/booking','Booking'],
        ['/admin/payment','Payment'],
    ]
    return <>
    <Navbar urls={urls} make_logout={MakeLogout} page_type="admin" />
    <Outlet/>
    </>
}
