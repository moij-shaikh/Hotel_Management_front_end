import style from "./Navbar.module.css"
import { Link } from "react-router"

import {useState} from 'react'
import {Menu,X} from 'lucide-react'

export default () => {
    const [menu,setMenu]=useState(false)
    return <>
        <header className={style.navbar} >
            <div className={style.company_info}>
                <svg xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    width="34" height="34" fill="none">
                    <rect x="2" y="2" width="28" height="28" rx="7"
                        stroke="currentColor" strokeWidth="1.6" />
                    <path d="M7 23V10L14 18L21 10V23"
                        stroke="currentColor" strokeWidth="2"
                        strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M18 23L25 10"
                        stroke="#B77A50" strokeWidth="2"
                        strokeLinecap="round" />
                </svg>
                <h2>MY HOTEL</h2>
            </div>
            <div className={style.mobile_controls} onClick={()=>setMenu(!menu)}>
                {menu ? <X/>:<Menu/>}
            </div>
            <div className={`${style.navbar_cta} ${menu ? style.show:""}`}>
                <nav className={style.nav_links}>
                    <Link to="/admin/user">Users</Link>
                    <Link to="/admin/room" >Room</Link>
                    <Link to="/admin/booking" >Booking</Link>
                    <Link to="/admin/payment" >Payment</Link>
                </nav>
                <button>Logout</button>
            </div>
        </header>
    </>
}
