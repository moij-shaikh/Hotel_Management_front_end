import style from './Register.module.css'

export default () => {
    return <>
        <main className={style.register_page}>
            <section className={style.content}>
                <article className={style.page_heading}>
                    <h1>Create Guest Account</h1>
                    <p>Book rooms faster and track every reservation in one place.</p>
                </article>
                <form className={style.register_form}>
                    <div className={style.form_row}>
                        <label htmlFor='fullname'>Full Name</label>
                        <input id='fullname' type='text' placeholder='Tony Stark' />
                    </div>
                    <div className={style.form_row}>
                        <label htmlFor='email_address'>Email Address</label>
                        <input id='email_address' type='email' placeholder='example@xyz.com' />
                    </div>
                    <div className={style.form_row}>
                        <label htmlFor='password'>Password</label>
                        <input id='password' type='password' placeholder='******' />
                    </div>
                    <div className={style.form_row}>
                        <label>Confirm Password</label>
                        <input type='password' placeholder='Re-enter password' />
                    </div>
                    <button className={style.register_btn}>Register</button>
                </form>
            </section>
        </main>
    </>
}