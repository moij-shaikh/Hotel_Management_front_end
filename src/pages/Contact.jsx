import style from './Contact.module.css'
import { MapPin, MailIcon, PhoneIcon } from 'lucide-react'
export default () => {
    return (
        <main className={style.contact_sec}>
            <section className={style.contact_hero} >
                <span className={style.hero_label}>
                    GET IN TOUCH
                </span>
                <h1>
                    We'd love to <br />
                    hear from you.
                </h1>
                <p>
                    Questions about reservations, airport transfers,
                    or private events? Our team is here to help make
                    your stay unforgettable.
                </p>
            </section>
        </main>
    )
}