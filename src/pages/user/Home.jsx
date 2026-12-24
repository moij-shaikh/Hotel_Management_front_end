import style from './Home.module.css'
import { useState, useEffect } from 'react'
import authStore from "../../store/authStore"

export default () => {
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [id, setId] = useState("")
    const access_token = authStore((s) => s.token)
    useEffect(() => {
        async function getInfo() {
            const req = await fetch("http://127.0.0.1:8000/user", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${access_token}`
                }
            })
            const data = await req.json()
            if (req.ok) {
                alert(data)
                setEmail(data.email)
                setFullName(data.name)
                setPhone(data.phone_number)
                setId(data.id)
                console.log(data)
            } else {
                alert(data.detail)
            }
        }
        getInfo()
    }, [])
    return <>
        <section className={style.hero}></section>
    </>
}