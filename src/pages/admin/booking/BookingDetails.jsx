import style from "./Booking.module.css"

export default () => {
    return <main className={style.booking_detail_page}>
        <article className={style.page_heading}>
            <div>
                <span>HOTEL MANAGEMENT</span>
                <h1>Booking Details</h1>
                <p>View complete information about this reservation.</p>
            </div>
            <button className={style.back_btn}>
                Back to Booking
            </button>
        </article>

        <section className={style.booking_summary}>
            <div className={style.booking_header}>
                <div>
                    <p>Booking ID</p>
                    <h2>01</h2>
                </div>
                <span className={style.status}>Check In</span>
            </div>
            <article className={style.content_grid}>
                <div className={style.info_card}>
                    <div className={style.detail_row}>
                        <p>User ID</p>
                        <h4>01</h4>
                    </div>
                    <div className={style.detail_row}>
                        <p>Room ID</p>
                        <h4>01</h4>
                    </div>
                    <div className={style.detail_row}>
                        <p>Booked At</p>
                        <h4>02-01-2026</h4>
                    </div>
                    <div className={style.detail_row}>
                        <p>Check In Date</p>
                        <h4>10-10-2026</h4>
                    </div>
                    <div className={style.detail_row}>
                        <p>Check Out Date</p>
                        <h4>15-10-2606</h4>
                    </div>
                </div>

                <div className={style.payment_card}>
                    <div className={style.payment_item}>
                        <p>Grand Total</p>
                        <h2>150</h2>
                    </div>
                    <div className={style.balance}>
                        <p>Remaining Amount</p>
                        <h2>50</h2>
                    </div>
                </div>

            </article>



        </section>
    </main>
}