import style from './Landing.module.css'
import RoomCard from '../../components/room_card/RoomCard'
import InfoCard from '../../components/info_card/InfoCard'
import { useEffect } from 'react'

import { ArrowRight, BadgeCheck, Headset, BedDouble, MapPin } from 'lucide-react'

import state from '../../store/roomStore'

function Landing() {
    const rooms = state((s) => s.rooms)
    const fetchRoom = state((s) => s.fetchRoom)
    useEffect(() => {
        fetchRoom()
    }, [])

    return <>
        <main className={style.landing_page}>

            <section className={style.hero}>
                <div className={style.hero_content}>

                    <h6 className={style.hero_address}><span className={style.location_dot}> </span>  Goa, India</h6>
                    <h1 className={`${style.slogan} heading1`}>Where every stay <br /> <span>Feels like a vacation</span></h1>

                    <p className='body'>
                        Discover thoughtfully designed rooms, exceptional
                        hospitality, and peaceful moments in the heart of Goa.
                    </p>
                    <button className={style.hero_button}>
                        Explore Rooms <span>{<ArrowRight size={16} />}</span>
                    </button>
                </div>
            </section>

            {
                rooms.length > 0 ? (
                    <section className={style.featured_sec} id="featured-rooms">
                        <article className={style.featured_sec_info}>
                            <span className='body-small'>Quality Accommodations</span>
                            <h1 className='heading1'>Featured Rooms & Suites</h1>
                            <p className='body-small'>Thoughtfully appointed spaces with natural daylight, bespoke linens, and quiet courtyard views.</p>
                        </article>
                        <div className={style.featured_sec_rooms}>
                            {
                                rooms.map((room) => <RoomCard key={room.id} room={room} />)
                            }
                        </div>
                    </section>) : ""
            }

            <section className={style.why_us_sec}>
                <div className={style.why_us_heading}>
                    <span className='body-small'>The Quality Standard</span>
                    <h1 className='heading1'>Why Guests Choose US</h1>
                    <p className='body'>
                        Thoughtful details and exceptional hospitality
                        make every stay memorable.
                    </p>
                </div>

                <div className={style.why_us_sec_info}>
                    <InfoCard icon={BadgeCheck} title='Best Rate Guarantee' description='Book directly with us and enjoy best available rates without hidden platform fees. ' />
                    <InfoCard icon={Headset} title="Personalized Service" description="Our friendly team is always ready to help make your stay comfortable and memorable." />
                    <InfoCard icon={BedDouble} title="Premium Comfort" description="Relax in thoughtfully designed rooms with modern amenities and a peaceful atmosphere." />
                    <InfoCard icon={MapPin} title="Prime Location" description="Enjoy convenient access to popular attractions, local experiences, and beautiful surroundings." />

                </div>
            </section>
        </main>

    </>
}

export default Landing