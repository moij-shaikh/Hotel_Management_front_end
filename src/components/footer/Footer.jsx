import style from './Footer.module.css'
import { Link } from 'react-router'



function Footer({urls}){
    return <footer className={style.footer_sec}>
        <div className={style.footer_sec_heading}>
            <span className='body'>MY HOTEL</span>
            <p className='body-small'>@ 2026 MY HOTEL</p>
        </div>
        <nav className={style.footer_sec_links}>
            {
                urls.map((e)=>(<Link to={e[0]} key={e[0]} className='body'>{e[1]}</Link>))
            }
        </nav>
    </footer>
}
export default  Footer