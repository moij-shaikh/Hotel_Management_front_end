import Sidebar from "../components/Sidebar"
import { Outlet } from "react-router"
export default ()=>{
    return <>
    <Sidebar/>
    <Outlet/>
    </>
}