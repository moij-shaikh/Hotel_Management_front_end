import style from './Login.module.css'


export default () => {
    return <>
        <main className={style.login_page}>
            <article className={style.page_heading}>
                <h1>Welcome Back</h1>
                <p>
                    Sign in to manage your upcoming reservations and guest profile.
                </p>
            </article>

            <form className={style.login_form}>
                <div className={style.form_group}>
                    <label htmlFor='email'>Email Address</label>
                    <input type='email' placeholder='example@xyz.com' id='email'/>
                </div>
                <div className={style.form_group} >
                    <aside>
                        <label>Password</label>
                        <a>Forgot password?</a>
                    </aside>
                    <input type='password' placeholder='12345678' />
                </div>
                <button className={style.submit_btn}>Sign In</button>
            </form>

            <section className={style.page_cta}></section>
        </main>
    </>
}