import { LucideHotel, Menu , X } from "lucide-react"
import { Link, useNavigate } from 'react-router'
import {useState} from 'react'
import style from './Navbar.module.css'
export default () => {
    const navigate = useNavigate()
    const [isMenu, setIsMenu]=useState(false)
    return <>
        <header className={style.header}>
            <div className={style.navbar_company_info}>
                <LucideHotel size={24} />
                <h1>My Hotel</h1>
            </div>
            <button className={style.hamburger} onClick={()=>{setIsMenu(!isMenu)}}>
                {isMenu ? <X size={32}/>: <Menu size={32}/>} 
            </button>

            <div className={`${style.menu} ${isMenu ? style.active:""}`}>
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