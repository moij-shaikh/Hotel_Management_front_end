import style from './Room.module.css'
import Roomcard from '../components/RoomCard'
import { Search } from 'lucide-react'

export default () => {
    return <>
        <section className={style.hero}>
            <div className={style.hero_heading}>
                <span>MY HOTEL Collection</span>
                <h1>Rooms & Suites</h1>
                <p>
                    Filter by room category, guest capacity, nightly rate, or real-time availability to find the right space for your stay.
                </p>
            </div>
        </section>
        <section className={style.search_sec}>
            <article className={style.search_area}>
                <div id={style.search_field}>
                    <label>Search Rooms</label>
                    <div className={style.search_area_search_bar}>
                        <Search size={18} />
                        <input type='search' placeholder='Search by names' />
                    </div>
                </div>
                <div id={style.search_type}>
                    <label>Room Type</label>
                    <select>
                        <option>All types</option>
                        <option>All types</option>
                    </select>
                </div>
                <div id={style.search_capacity}>
                    <label>Capacity</label>
                    <select>
                        <option>Any Capacity</option>
                    </select>

                </div>
                <div id={style.search_price}>
                    <label>Max Price / Night</label>
                    <select>
                        <option>All Price</option>
                    </select>
                </div>


            </article>
        </section>
        <section className={style.room_section}>
            <Roomcard />
            <Roomcard />
            <Roomcard />
            <Roomcard />
        </section>
    </>
}