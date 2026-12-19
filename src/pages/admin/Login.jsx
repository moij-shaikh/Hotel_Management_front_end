import style from './Login.module.css'

export default () => {
    return <>
        <main className={style.login_page}>
            <article className={style.page_heading}>
                <h1>Admin Sign In</h1>
                <p>
                    Authorized hotel administrators only.
                </p>
            </article>

            <form className={style.login_form}>
                <div className={style.form_group}>
                    <label htmlFor='email'>Email Address</label>
                    <input type='email' placeholder='example@xyz.com' id='email' />
                </div>
                <div className={style.form_group} >
                    <aside>
                        <label>Password</label>
                    </aside>
                    <input type='password' placeholder='12345678' />
                </div>
                <button className={style.submit_btn}>Sign In to Admin Dashboard</button>
            </form>

            <section className={style.page_cta}></section>
        </main>
    </>
}