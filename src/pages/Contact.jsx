import style from './Contact.module.css'
import { LocateIcon } from 'lucide-react'
export default () => {
    return <>
        <main className={style.contact_sec}>

            <section className={style.contact_hero}>
                <h1>Contact US</h1>
                <p>
                    Questions about reservations, airport transfers, or private events? Our front-desk team responds
                    within two hours.
                </p>
            </section>

            <section className={style.contact_content}>
                <article className={style.contact_card}>
                    
                </article>
            </section>

        </main>

    </>
}