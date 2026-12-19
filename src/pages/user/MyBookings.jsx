import style from './MyBookings.module.css'

import RoomCard from '../../components/BookingRoomCard'

export default () => {
    return <>
        <main className={style.booking_page}>
           <RoomCard/>
           <RoomCard/>
           <RoomCard/>
        </main>
    </>
}