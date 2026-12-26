import authStore from "../../store/authStore"
import {Navigate} from "react-router"
import style from "./BookRoom.module.css"
export default ()=>{
    const isLoggedIn = authStore(s=>s.isLoggedIn)
    if(!isLoggedIn){
        return <Navigate to="/login" replace />
    }
    return <>
    <main className={style.booking_page}>
        <form className={style.booking_form}>
            <div className={style.form_row}>
                <label htmlFor="check_in_date">Check-in Date</label>
                <input type="date" id="check_in_date" />
            </div>
            <div className={style.form_row}>
                <label htmlFor="check_in_time">Check-in Time </label>
                <input id="check_in_time" type="time"/>
            </div>
        </form>
    </main>
    </>
}