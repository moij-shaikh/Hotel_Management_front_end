import style from './Login.module.css'
import authStore from "../../store/authStore"
import { useState } from 'react'
import {useNavigate} from 'react-router'

export default () => {
    const navigate=useNavigate()
    const [username,setUsername]=useState("")
    const [password,setPassword]=useState("")
    const login = authStore((s)=>s.login)
    async function Login_Form(e){
        e.preventDefault()
        const data=new URLSearchParams()
        data.append("username" , username)
        data.append("password",password)
        const req = await fetch("http://127.0.0.1:8000/user/login",{
            method:"POST",
            body:data,
            credentials:"include"

        })
        const res = await req.json()
        if(req.ok){
            login(res.access_token)
            navigate("/dashboard")
        }else{
            alert(res.detail)
        }
    }
    return <>
        <main className={style.login_page}>
            <article className={style.page_heading}>
                <h1>Welcome Back</h1>
                <p>
                    Sign in to manage your upcoming reservations and guest profile.
                </p>
            </article>

            <form className={style.login_form} onSubmit={Login_Form} >
                <div className={style.form_group}>
                    <label htmlFor='email' >Email Address</label>
                    <input type='email' placeholder='example@xyz.com' id='email' value={username} onChange={(e)=>setUsername(e.target.value)} />
                </div>
                <div className={style.form_group} >
                    <aside>
                        <label>Password</label>
                        <a>Forgot password?</a>
                    </aside>
                    <input type='password' value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='12345678' />
                </div>
                <button className={style.submit_btn}>Sign In</button>
            </form>

            <section className={style.page_cta}></section>
        </main>
    </>
}