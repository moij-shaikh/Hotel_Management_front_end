import style from './Landing.module.css'
import RoomCard from '../components/RoomCard'
import Infocard from '../components/Infocard'
import { useEffect } from 'react'

import { ArrowRight } from 'lucide-react'

import state from '../store/roomStore'

export default () => {
    const rooms = state((s) => s.rooms)
    const fetchRoom = state((s) => s.fetchRoom)
    useEffect(() => {
        fetchRoom()
    }, [])

    return <>
        <main className={style.landing_page}>

            <section className={style.hero}>
                <div className={style.hero_content}  id="hero">

                    <h6 className={style.hero_address}><span className={style.location_dot}> </span>  Goa, India</h6>
                    <h1 className={style.slogan}>Where every stay <br /> <span>Feels like a vacation</span></h1>

                    <p>
                       Discover thoughtfully designed rooms, exceptional
                        hospitality, and peaceful moments in the heart of Goa.
                    </p>
                    <button className={style.hero_button}>
                        Explore Rooms <span>{<ArrowRight size={16}/>}</span>
                    </button>
                </div>
            </section>

            <section className={style.featured_sec} id="featured-rooms">
                <article className={style.featured_sec_info}>
                    <span>Quality Accommodations</span>
                    <h1>Featured Rooms & Suites</h1>
                    <p>Thoughtfully appointed spaces with natural daylight, bespoke linens, and quiet courtyard views.</p>
                </article>
                <div className={style.featured_sec_rooms}>
                    {
                        rooms.map((room) => <RoomCard key={room.id} room={room} />)

                    }
                </div>
            </section>

            <section className={style.why_us_sec}  id="why-us">
                <div className={style.why_us_heading}>
                    <span>The Quality Standard</span>
                    <h1>Why Guests Choose US</h1>
                    <p>
                        Thoughtful details and exceptional hospitality
                        make every stay memorable.
                    </p>
                </div>

                <div className={style.why_us_sec_info}>
                    <Infocard />
                    <Infocard />
                    <Infocard />
                    <Infocard />

                </div>
            </section>
        </main>

    </>
}