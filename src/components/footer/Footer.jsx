import style from './Footer.module.css'



export default () => {
    return <footer className={style.footer_sec}>
        <div className={style.footer_sec_heading}>
            <h4>MY HOTEL</h4>
            <p> @ 2026 MY HOTEL</p>
        </div>
        <nav className={style.footer_sec_links}>
            <p>Home</p>
            <p>Rooms</p>
            <p>About</p>
            <p>Contact</p>
            <p>Login</p>
        </nav>
    </footer>
}