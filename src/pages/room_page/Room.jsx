import style from './Room.module.css'
import Roomcard from '../../components/room_card/RoomCard'
import { Search , RefreshCcw} from 'lucide-react'
import { useEffect } from 'react'

import state from '../../store/roomStore'
function Room(){
    const rooms =state((s)=>s.rooms)
    const fetchRoom=state((s)=>s.fetchRoom)
    useEffect(()=>{
        fetchRoom()
    },[])


    return <>
        <section className={style.hero}>
            <div className={style.hero_heading}>
                <span className='body-small'>MY HOTEL Collection</span>
                <h1 className="heading1">Rooms & Suites</h1>
                <p className='body'>
                    Filter by room category, guest capacity, nightly rate, or real-time availability to find the right space for your stay.
                </p>
            </div>
        </section>
        
        <section className={style.search_sec}>
            <article className={style.search_area}>
                <div id={style.search_field}>
                    <label htmlFor='search' >Search Rooms</label>
                    <div className={style.search_area_search_bar}>
                        <Search size={18} />
                        <input type='search' id='search' placeholder='Search by names' />
                    </div>
                </div>
                <div id={style.search_type}>
                    <label htmlFor='room_type' >Room Type</label>
                    <select id='room_type' >
                        <option>All types</option>
                        <option>Single</option>
                        <option>Deluxe</option>
                        <option>Suite</option>
                    </select>
                </div>
                <div id={style.search_capacity}>
                    <label htmlFor='capacity' >Capacity</label>
                    <select id='capacity'>
                        <option>Any Capacity</option>
                        <option>2+ Guests</option>
                        <option>3+ Guests</option>
                        <option>4+ Guests</option>
                    </select>
                </div>
                <div id={style.search_price}>
                    <label htmlFor='price'>Max Price / Night</label>
                    <select id='price'>
                        <option>All Price</option>
                        <option>Under ₹2,000</option>
                        <option>Under ₹5,000</option>
                        <option>Under ₹10,000</option>
                    </select>
                </div>
            </article>
            <aside className={style.search_bottom}>
                <div className={style.show_available_room} >
                    <input type='checkbox' id='show_available_room' />
                    <label htmlFor='show_available_room' >Show available only</label>
                </div>
                <div className={style.reset_filters}>
                    <RefreshCcw size={14} color='red'/>
                    <span>Reset all filters</span>
                </div>
            </aside>

        </section>
        <section className={style.room_section}>
            {
                rooms.map((room)=><Roomcard key={room.id} room={room}/>)
            }
            
        </section>
    </>
}

export default Room