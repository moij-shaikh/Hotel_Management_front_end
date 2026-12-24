import style from './Profile.module.css'
import {useState, useEffect} from 'react'
import authStore from "../../store/authStore"
export default () => {
    const [fullName,setFullName]=useState("")
    const [email,setEmail]=useState("")
    const [phone,setPhone]=useState("")
    const [id,setId]=useState("")
    const access_token=authStore((s)=>s.token)
    useEffect(()=>{
        async function getInfo(){
            const req= await fetch("http://127.0.0.1:8000/user",{
                method:"GET",
                headers:{
                    Authorization: `Bearer ${access_token}`
                }
            })
            const data= await req.json()
            if(req.ok){
                alert(data)
                setEmail(data.email)
                setFullName(data.name)
                setPhone(data.phone_number)
                setId(data.id)
                console.log(data)
            }else{
                alert(data.detail)
            }
        }
    getInfo()
    },[])
    return <>
        <main className={style.profile_page}>
            <section className={style.personal_info}>
                <h1>Personal Information</h1>
                <form className={style.info_form}>
                    <aside className={style.form_row}>
                        <label htmlFor='id_num'>Id Number</label>
                        <input type='text'  id='id_num' value={id} readOnly />
                    </aside>
                    <aside className={style.form_row}>
                        <label htmlFor='full_name'>Full Name</label>
                        <input type='text'  id='full_name' value={fullName} readOnly />
                    </aside>
                    <aside className={style.form_row}>
                        <label htmlFor='email'>Email Address</label>
                        <input type='email' id='email' value={email} readOnly/>
                    </aside>
                    <aside className={style.form_row}>
                        <label htmlFor='phone_num'>Phone Number</label>
                        <input type='text' id='phone_num' value={phone} readOnly/>
                    </aside>


                </form>
            </section>

        </main>
    </>
}