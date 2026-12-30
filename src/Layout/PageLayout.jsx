import { Outlet } from "react-router";
import Navbar from '../components/navbar/Navbar'
import Footer from '../components/footer/Footer'

export default ()=>{
    const urls=[
        ['/','Home'],
        ['/about','About'],
        ['/room','Room'],
        ['/contact','Contact'],
    ]
    return <>
    <Navbar urls={urls}  page_type="public"/>
    <Outlet/>
    <Footer urls={urls} />
    </>
}
