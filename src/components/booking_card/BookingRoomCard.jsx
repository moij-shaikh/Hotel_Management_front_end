import style from './BookingRoomCard.module.css'
import RoomImg from "../../assets/hotel_bg.jpg"


function BookingRoomCard(){
    return <>
        <section className={style.room_card}>
            <div className={style.card_image}>
                <img src={RoomImg} alt="Hotel Room" />
            </div>
            <div className={style.room_details} >
                <aside className={style.room_heading}>
                    <h3>Room #1</h3>
                    <span>Room type</span>
                </aside>
                <div className={style.booking_dates}>
                    <div>
                        <label>Check-in</label>
                        <p>check-in date</p>
                    </div>

                    <div>
                        <label>Check-out</label>
                        <p>checkout date</p>
                    </div>
                </div>
                <div className={style.booking_price}>

                    <p>Room Price / Night</p>

                    <h4>
                        180/day
                    </h4>

                </div>
                <div className={style.booking_total}>
                    <span>Total Amount</span>
                    <strong> 180</strong>
                </div>
                <div className={style.card_cta}>
                    <button className={style.extent_booking}>Extent Booking</button>
                    <button className={style.cancel_booking}>Cancel Booking</button>

                </div>


            </div>

        </section>
    </>
}

export default BookingRoomCard