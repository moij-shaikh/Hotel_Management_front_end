import { Menu, X } from "lucide-react"
import { Link, useNavigate } from 'react-router'
import { useState } from 'react'
import style from './Navbar.module.css'
function Navbar({ urls, page_type, make_logout }) {
    const navigate = useNavigate()
    const [isMenu, setIsMenu] = useState(false)
    return <header className={style.header}>
        <div className={style.navbar_company_info}>

            <svg xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                width="34" height="34" fill="none">
                <rect x="2" y="2" width="28" height="28" rx="7"
                    stroke="#F7F5F0" strokeWidth="1.6" />
                <path d="M7 23V10L14 18L21 10V23"
                    stroke="#F7F5F0" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18 23L25 10"
                    stroke="#B77A50" strokeWidth="2"
                    strokeLinecap="round" />
            </svg>

            <span className="body">MY HOTEL</span>
        </div>
        <button className={style.hamburger} onClick={() => { setIsMenu(!isMenu) }}>
            {isMenu ? <X size={32} /> : <Menu size={32} />}
        </button>

        <div className={`${style.menu} ${isMenu ? style.active : ""}`}>
            <nav className={style.nav}>
                {urls.map((e) => (<Link to={e[0]} key={e[0]}> {e[1]}</Link>))}
            </nav>
            <div className={style.nav_btns}>
                {page_type === "public" ? (<>
                    <button className={style.sec_btn} onClick={() => { navigate('/login') }}>Login</button>
                    <button className={style.prim_btn} onClick={() => { navigate('/register') }}>Register</button>
                </>) : <button className={style.logout_btn} onClick={make_logout}>Logout</button>}
            </div>
        </div>
    </header>
}

export default Navbar