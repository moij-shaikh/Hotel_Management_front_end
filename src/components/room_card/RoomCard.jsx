import style from './RoomCard.module.css'
function RoomCard ({room}){
    return <>
    <section className={style.room_card}>
        <span className={style.status}>{room.status}</span>

        <img src={room.image} alt='Room Image'/>

        <article className={style.room_details}>
            <div className={style.room_info}>
                <span>{room.room_type}</span>
                <span>{room.price}</span>
            </div>
            <div className={style.room_titles}>
                <h2>{room.title}</h2>
                <p>{room.description}</p>
            </div>
            <button>Book Room</button>
        </article>
    </section>
    </>
}

export default RoomCard