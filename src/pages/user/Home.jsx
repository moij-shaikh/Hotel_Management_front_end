import style from './Home.module.css'
import { useState, useEffect } from 'react'
import authStore from "../../store/authStore"
import { BedDouble, CalendarDays, UserRound } from 'lucide-react'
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
        <main className={style.home}>
            <section className={style.welcome}>
                <div>
                    <span>MY HOTEL COLLECTION</span>
                    <h1>Welcome back, {fullName}</h1>
                    <p>Relax, unwind, and make your next stay memorable.</p>
                </div>
                <div className={style.welcome_icon}>
                    <BedDouble size={40} />
                </div>
            </section>
            <section className={style.home_content}>
                <article className={style.profile_card}>
                    <div className={style.card_heading}>
                        <UserRound size={22} />
                        <h2>Personal Information</h2>
                    </div>
                    <div className={style.profile_info}>
                        <div>
                            <span>Gust ID</span>
                            <p>{id}</p>
                        </div>
                        <div>
                            <span>Full Name</span>
                            <p>{fullName}</p>
                        </div>
                        <div>
                            <span>Email Address</span>
                            <p>{email}</p>
                        </div>
                        <div>
                            <span>Phone Number</span>
                            <p>{phone}</p>
                        </div>
                    </div>
                </article>
                <article className={style.booking_card}>
                    <CalendarDays size={28}/>
                    <h2>My Reservation</h2>
                    <p>View and manage your upcoming hotel stays.</p>
                    <button>View Reservations</button>
                </article>
            </section>
        </main>
    </>
}