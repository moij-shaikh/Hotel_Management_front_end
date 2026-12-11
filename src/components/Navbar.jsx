import { LucideHotel, Menu, X } from "lucide-react"
import { Link, useNavigate } from 'react-router'
import { useState } from 'react'
import style from './Navbar.module.css'
export default () => {
    const navigate = useNavigate()
    const [isMenu, setIsMenu] = useState(false)
    return <>
        <header className={style.header}>
            <div className={style.navbar_company_info}>

                <svg xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    width="34" height="34" fill="none">
                    <rect x="2" y="2" width="28" height="28" rx="7"
                        stroke="currentColor" stroke-width="1.6" />
                    <path d="M7 23V10L14 18L21 10V23"
                        stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M18 23L25 10"
                        stroke="#B77A50" stroke-width="2"
                        stroke-linecap="round" />
                </svg>

                <h1>My Hotel</h1>
            </div>
            <button className={style.hamburger} onClick={() => { setIsMenu(!isMenu) }}>
                {isMenu ? <X size={32} /> : <Menu size={32} />}
            </button>

            <div className={`${style.menu} ${isMenu ? style.active : ""}`}>
                <nav className={style.nav}>
                    <Link to='/'>Home</Link>
                    <Link to='/about' >About</Link>
                    <Link to='/room' >Rooms</Link>
                    <Link to='/contact'>Contact</Link>
                </nav>
                <div className={style.nav_btns}>
                    <button className={style.sec_btn} onClick={() => { navigate('/login') }}>Login</button>
                    <button className={style.prim_btn} onClick={() => { navigate('/register') }}>Register</button>
                </div>
            </div>
        </header>
    </>
}