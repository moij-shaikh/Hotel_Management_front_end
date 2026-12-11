import style from './RoomCard.module.css'
import Roomimg from '../assets/Picture.png'
export default ()=>{
    return <>
    <section className={style.room_card}>
        <img src={Roomimg} alt='Room Image'/>
        <article className={style.room_details}>
            <div className={style.room_info}>
                <h6>Room Type</h6>
                <h6>Price</h6>
            </div>
            <div className={style.room_titles}>
                <h1>Alabaster Twin Studio</h1>
                <p>2 Guests · 36 m² · Two tailored single beds, oak writing desk, and espresso bar.</p>
            </div>
            <button>View Details</button>
        </article>
    </section>
    </>
}