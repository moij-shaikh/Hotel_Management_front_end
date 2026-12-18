import style from './Contact.module.css'
import { MapPin, MailIcon, PhoneIcon } from 'lucide-react'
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

            <section className={style.contact_content} >
                <article className={style.info_card} >
                    <div className={style.info_field} >
                        <span>
                            <MapPin size={24} />
                        </span>
                        <aside>
                            <h5>Address</h5>
                            <p>
                                Lorem ipsum dolor sit amet consectetur adipisicing.
                            </p>
                        </aside>
                    </div>
                    <div className={style.info_field} >
                        <span>
                            <MailIcon size={24} />
                        </span>
                        <aside>
                            <h5>Email</h5>
                            <p>
                                example@xyz.com
                            </p>
                        </aside>
                    </div>
                    <div className={style.info_field} >
                        <span>
                            <PhoneIcon size={24} />
                        </span>
                        <aside>
                            <h5>Phone</h5>
                            <p>+91 000-000-0000</p>
                        </aside>
                    </div>
                </article>

                <article className={style.address_card}>
                    <svg xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 32 32"
                        width="34" height="34" fill="none">
                        <rect x="2" y="2" width="28" height="28" rx="7"
                            stroke="currentColor" strokeWidth="1.6" />
                        <path d="M7 23V10L14 18L21 10V23"
                            stroke="currentColor" strokeWidth="2"
                            strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M18 23L25 10"
                            stroke="#B77A50" strokeWidth="2"
                            strokeLinecap="round" />
                    </svg>
                    <h3>MY HOTEL Courtyard Location</h3>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Non quis repellat nihil?
                    </p>
                </article>
            </section>
            
            <section className={style.contact_form}>
                <h2>Send a Message</h2>
                <form className={style.form_container}>
                    <div>
                        <aside className={style.name_field} >
                            <label>Full Name</label>
                            <input type='text' placeholder='Enter Name' />
                        </aside>
                        <aside className={style.email_field} >
                            <label>Email Address</label>
                            <input type='email' placeholder='example@xyz.com' />
                        </aside>
                    </div>

                    <aside className={style.form_field} >
                        <label>Subject</label>
                        <input type='text' placeholder='Enter Name' />
                    </aside>
                    <aside className={style.form_field} >
                        <label>Message</label>
                        <textarea placeholder='Tell us your message '></textarea>
                    </aside>
                    <button>Submit</button>
                </form>
            </section>

        </main>

    </>
}