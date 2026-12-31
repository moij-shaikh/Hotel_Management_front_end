import style from './Contact.module.css'
import { MapPin, PhoneIcon, ArrowUpRight, Clock , Send} from 'lucide-react'
export default () => {
    return (
        <main className={style.contact_sec}>
            <section className={style.contact_hero} >
                <span className={`${style.hero_label} 'body-small'`}>
                    GET IN TOUCH
                </span>
                <h1 className='heading1'>
                    We'd love to <br />
                    hear from you.
                </h1>
                <p>
                    Questions about reservations, airport transfers,
                    or private events? Our team is here to help make
                    your stay unforgettable.
                </p>
            </section>

            <section className={style.contact_layout}>

                <div className={style.contact_content}>

                    <article className={style.info_card}>
                        <h3 className='heading3'>Contact Information</h3>

                        <p className={style.info_intro}>
                            Reach out to us anytime. We'd be happy to assist.
                        </p>

                        <div className={style.info_field}>

                            <div className={style.info_icon}>
                                <MapPin size={21} />
                            </div>
                            <div className={style.info_text}>
                                <h5>Our Location</h5>
                                <p>
                                    Goa, India
                                    <br />
                                    My Hotel
                                </p>
                                <a href="https://maps.google.com/?q=Goa+India">
                                    Get Directions
                                    <ArrowUpRight size={14} />
                                </a>
                            </div>

                        </div>

                        <div className={style.info_field}>
                            <div className={style.info_icon}>
                                <PhoneIcon size={21} />
                            </div>
                            <div className={style.info_text}>
                                <h5>Phone Number</h5>
                                <a>+91 000 000 0000</a>
                                <p>
                                    Our front desk is ready to assist.
                                </p>
                            </div>

                        </div>

                        <div className={style.info_field}>
                            <div className={style.info_icon}>
                                <Clock />
                            </div>
                            <div className={style.info_text}>
                                <h5>Front Desk</h5>
                                <p>
                                    Available 24 hours
                                    <br />
                                    Every day of the week
                                </p>
                            </div>
                        </div>

                    </article>

                    <article className={style.address_card}>
                        <div className={style.address_icon}>
                            <MapPin size={25} />
                        </div>
                        <div>
                            <span>VISIT US</span>
                            <h2>
                                My Hotel Courtyard
                            </h2>
                            <p>
                                Experience thoughtful hospitality
                                and peaceful luxury in beautiful Goa.
                            </p>
                        </div>

                        <a className={style.address_link} >Explore Location <ArrowUpRight size={16} /> </a>
                    </article>

                </div>

                <section className={style.contact_form}>

                    <div className={style.form_heading}>
                        <span>LET'S CONNECT</span>
                        <h2>Send us a message</h2>
                        <p>
                            Fill out the form below and our team will get back to you as soon
                            as possible.
                        </p>
                    </div>
                    <form className={style.form_container}>
                        <div className={style.form_row}>
                            <div className={style.form_field}>
                                <label htmlFor="full_name">Full Name</label>
                                <input type='text' placeholder='your full name' id='full_name' />
                            </div>

                            <div className={style.form_field}>
                                <label htmlFor='email'>Email Address</label>
                                <input type='email' placeholder='example@xyz.com' id='email' />
                            </div>

                        </div>
                        <div className={style.form_field}>
                            <label htmlFor="message">Your Message</label>
                            <textarea id='message' placeholder='Tell us how we can help...'></textarea>
                        </div>
                        <button type="submit" className={style.submit_button}>
                            Send Message
                            <Send size={17} />
                        </button>
                    </form>

                </section>

            </section>
        </main>
    )
}