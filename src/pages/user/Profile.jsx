import style from './Profile.module.css'

export default () => {
    return <>
        <main className={style.profile_page}>
            <section className={style.personal_info}>
                <h1>Personal Information</h1>
                <form className={style.info_form}>
                    <aside className={style.form_row}>
                        <label htmlFor='full_name'>Full Name</label>
                        <input type='text' placeholder='Tony Stark' id='full_name' />
                    </aside>
                    <aside className={style.form_row}>
                        <label htmlFor='email'>Email Address</label>
                        <input type='email' id='email' />
                    </aside>
                    <aside className={style.form_row}>
                        <label htmlFor='phone_num'>Phone Number</label>
                        <input type='text' id='phone_num' />
                    </aside>
                    <button className={style.save_btn}>Save Changes</button>

                </form>
            </section>

        </main>
    </>
}