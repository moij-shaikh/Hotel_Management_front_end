import style from './About.module.css'
import HotelImg from '../../assets/hotel_bg.jpg'


export default () => {
    return <>
        <main className={style.about_sec}>
            <section className={style.hero}>
                <article className={style.hero_info}>
                    <h1 className='heading1'>
                        Hospitality Rooted <br />
                        in Calm Architecture
                    </h1>
                    <p className='body-small'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero consequatur magnam commodi numquam, eos non iusto! Voluptatibus quam, animi porro sapiente autem dignissimos, blanditiis asperiores tempore at molestiae nisi officiis!
                    </p>

                </article>
                <div className={style.hero_img}>
                    <img src={HotelImg} alt='Hotel Image' />
                </div>
            </section>

            <section className={style.cta_sec}>
                <article className={style.cta_sec_info}>
                    <h2 className='heading2'>Plan Your Next Stay at MY HOTEL</h2>
                    <p className='body-small'>
                        Browse available suites or reach out to our concierge for group and extended stays.
                    </p>
                </article>
                <aside className={style.cta_sec_btns}>
                    <button className={style.primary_btn}>Browse Rooms</button>
                    <button className={style.sec_btn} >Contact Us</button>
                </aside>
            </section>

            <section className={style.services}>
                <h1 className='heading1'>Facilities & Services</h1>
                <article className={style.services_info}>
                    <div className={style.info_card} >
                        <img src={HotelImg} />
                        <div className={style.info_card_text}>
                            <h6 className='heading6'>Thermal Spa & Pool</h6>
                            <p className='body-small'>
                                Heated 25m travertine lap pool, cedar sauna, and botanical steam room open daily.
                            </p>
                        </div>

                    </div>
                    <div className={style.info_card} >
                        <img src={HotelImg} />
                        <div className={style.info_card_text}>
                            <h3>Thermal Spa & Pool</h3>
                            <p>
                                Heated 25m travertine lap pool, cedar sauna, and botanical steam room open daily.
                            </p>
                        </div>

                    </div>
                    <div className={style.info_card} >
                        <img src={HotelImg} />
                        <div className={style.info_card_text}>
                            <h3>Thermal Spa & Pool</h3>
                            <p>
                                Heated 25m travertine lap pool, cedar sauna, and botanical steam room open daily.
                            </p>
                        </div>

                    </div>
                    <div className={style.info_card} >
                        <img src={HotelImg} />
                        <div className={style.info_card_text}>
                            <h3>Thermal Spa & Pool</h3>
                            <p>
                                Heated 25m travertine lap pool, cedar sauna, and botanical steam room open daily.
                            </p>
                        </div>

                    </div>
                </article>
            </section>

        </main>
    </>
}