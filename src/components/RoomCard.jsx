import style from './RoomCard.module.css'
import Roomimg from '../assets/Picture.png'
export default ()=>{
    return <>
    <section className={style.room_card}>

        <img src={Roomimg} alt='Room Image'/>

        <article className={style.room_details}>
            <div className={style.room_info}>
                <span>Room Type</span>
                <span>Price</span>
            </div>
            <div className={style.room_titles}>
                <h2>Alabaster Twin Studio</h2>
                <p>2 Guests · 36 m² · Two tailored single beds, oak writing desk, and espresso bar.</p>
            </div>
            {/* <div className={style.room_data}>
                <span></span>
            </div> */}
            <button>View Details</button>
        </article>
    </section>
    </>
}