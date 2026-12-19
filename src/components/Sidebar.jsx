import style from './Sidebar.module.css'
import { X , MenuIcon } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
export default () => {
    const [isMenu, setIsMenu]=useState(false)
    return <>
        <header className={style.navbar}>
            <article className={style.navbar_heading} >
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
                <h3>MY HOTEL</h3>
            </article>
            <div className={style.mobile_menu} onClick={()=>{setIsMenu(!isMenu)}}>
                {isMenu ? <X/>: <MenuIcon/>}
            </div>
            <nav className={`${style.navbar_links} ${isMenu ? style.show : ""}`}>
                <Link to='/profile'>My Profile</Link>
                <Link to='/booking'>Bookings</Link>
                <button className={style.logout}>Logout</button>
            </nav>
        </header>
    </>
}