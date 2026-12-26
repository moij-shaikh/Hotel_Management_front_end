import style from './Login.module.css'

import {useState} from "react"
import admin_auth from "../../store/admin_auth"

export default () => {
    const login=admin_auth((s)=>s.login)
    const [userName,setUserName]=useState("")
    const [password,setPassword]=useState("")
    async function AdminLogin(e){
        e.preventDefault()
        login(userName,password)
    }
    return <>
        <main className={style.login_page}>
            <article className={style.page_heading}>
                <h1>Admin Sign In</h1>
                <p>
                    Authorized hotel administrators only.
                </p>
            </article>

            <form className={style.login_form} onSubmit={AdminLogin} >
                <div className={style.form_group}>
                    <label htmlFor='username'>UserName</label>
                    <input type='text'  id='username' value={userName} onChange={e=>setUserName(e.target.value)} />
                </div>
                <div className={style.form_group} >
                    <aside>
                        <label>Password</label>
                    </aside>
                    <input type='password' placeholder='12345678' value={password} onChange={e=>setPassword(e.target.value)}/>
                </div>
                <button className={style.submit_btn}>Sign In to Admin Dashboard</button>
            </form>

            <section className={style.page_cta}></section>
        </main>
    </>
}