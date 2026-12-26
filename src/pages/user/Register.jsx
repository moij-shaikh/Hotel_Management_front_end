import style from './Register.module.css'
import { useState } from 'react'
export default () => {
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [phoneNumber,setPhoneNumber]=useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    async function Register_User(e) {
        e.preventDefault()
        if (password !== confirmPassword) {
            alert("Miss Match in Password")
            return
        }
        let data = new FormData
        data.append("full_name", fullName)
        data.append("email", email)
        data.append("password", password)
        data.append("phone_number",phoneNumber)
        const req = await fetch("http://127.0.0.1:8000/user", {
            method: "POST",
            body: data
        })
        const res = await req.json()
        if (!req.ok) {
            alert(res.detail)
        } else {
            alert(res.message)
        }
    }
    return <>
        <main className={style.register_page}>
            <section className={style.content}>
                <article className={style.page_heading}>
                    <h1>Create Guest Account</h1>
                    <p>Book rooms faster and track every reservation in one place.</p>
                </article>
                <form className={style.register_form} onSubmit={Register_User}>
                    <div className={style.form_row}>
                        <label htmlFor='fullname'>Full Name</label>
                        <input id='fullname' type='text' placeholder='Tony Stark' value={fullName} onChange={(e) => setFullName(e.target.value)} />
                    </div>
                    <div className={style.form_row}>
                        <label htmlFor='email_address'>Email Address</label>
                        <input id='email_address' type='email' placeholder='example@xyz.com' value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className={style.form_row}>
                        <label htmlFor='phone_number'>Phone Number</label>
                        <input id='phone_number' type='text' placeholder='000-000-0000' value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
                    </div>
                    <div className={style.form_row}>
                        <label htmlFor='password'>Password</label>
                        <input id='password' type='password' placeholder='******' value={password} onChange={e => setPassword(e.target.value)} />
                    </div>
                    <div className={style.form_row}>
                        <label>Confirm Password</label>
                        <input type='password' placeholder='Re-enter password' value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                    </div>
                    <button className={style.register_btn}>Register</button>
                </form>
            </section>
        </main>
    </>
}