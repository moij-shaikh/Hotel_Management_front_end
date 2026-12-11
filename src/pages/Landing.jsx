import style from './Landing.module.css'
import RoomCard from '../components/RoomCard'
export default () => {
    return <>
        <section className={style.hero}>
            <div className={style.hero_content}>
                <h6 className={style.hero_address}>India, Goa My Hotel</h6>
                <h1 className={style.slogan}>Where every stay <br /> Feels like a vacation</h1>
                <p>
                    Thoughtfully crafted suites, cedar-lined thermal baths, and warm architectural calm in
                    the heart of the Pearl District.
                </p>
            </div>
        </section>
        <RoomCard/>
    </>
}