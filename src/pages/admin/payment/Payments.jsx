import style from "./Payments.module.css"
import { SearchIcon } from "lucide-react"
export default () => {
  return <main className={style.payment_page}>
    <section className={style.page_heading}>
      <span>HOTEL MANAGEMENT</span>
      <h1>Payment</h1>
      <p>View payment history.</p>
    </section>

    <section className={style.search_sec}>
      <div className={style.search_box}>
        <SearchIcon size={20}/>
        <input type="text" placeholder="Enter Booking ID..." />
      </div>
      <select>
        <option>All</option>
        <option>Paid</option>
        <option>Unpaid</option>
      </select>
    </section>
  </main>
}
