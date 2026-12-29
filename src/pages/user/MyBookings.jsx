import style from './MyBookings.module.css'

import BookingRoomCard from '../../components/booking_card/BookingRoomCard'

export default () => {
    return <>
        <main className={style.booking_page}>
           <BookingRoomCard/>
           <BookingRoomCard/>
           <BookingRoomCard/>
        </main>
    </>
}