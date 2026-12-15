import style from './Landing.module.css'
import RoomCard from '../components/RoomCard'
import Infocard from '../components/Infocard'
export default () => {
    return <>
        <section className={style.hero}>
            <div className={style.hero_content}>
                <h6 className={style.hero_address}><span className={style.location_dot}> </span>  Goa, India</h6>

                <h1 className={style.slogan}>Where every stay <br /> <span>Feels like a vacation</span></h1>

                <p>
                    Thoughtfully crafted suites, cedar-lined thermal baths, and warm architectural calm in
                    the heart of the Pearl District.
                </p>
                <button className={style.hero_button}>
                    Explore Rooms <span>→</span>
                </button>
            </div>
        </section>
        <section className={style.featured_sec}>
            <article className={style.featured_sec_info}>
                <span>Quality Accommodations</span>
                <h1>Featured Rooms & Suites</h1>
                <p>Thoughtfully appointed spaces with natural daylight, bespoke linens, and quiet courtyard views.</p>
            </article>
            <div className={style.featured_sec_rooms}>
                <RoomCard />
                <RoomCard />
                <RoomCard />
                <RoomCard />
            </div>
        </section>
        <section className={style.why_us_sec}>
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

    </>
}