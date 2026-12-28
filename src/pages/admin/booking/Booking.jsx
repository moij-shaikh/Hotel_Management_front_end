import style from "./Booking.module.css"
import { useNavigate } from "react-router"
import { Search } from "lucide-react"
export default () => {
  const navigate=useNavigate()
  return <main className={style.booking_page}>
    <section className={style.page_heading}>
      <span>HOTEL MANAGEMENT</span>
      <h1>Booking</h1>
      <p>Manage room Booking</p>
    </section>

    <section className={style.search_sec}>
      <form>
        <div className={style.search_box}>
          <Search />
          <input type="text" placeholder="Search Booking By Id..." />
        </div>
        <select>
          <option>Status</option>
          <option>Status</option>
          <option>Status</option>
        </select>
      </form>
    </section>

    <section className={style.booking_record_sec}>
      <table>
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Room ID</th>
            <th>Status</th>
            <th >Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>01</td>
            <td>01</td>
            <td><span>Available</span></td>
            <td ><button className={style.view_booking_btn} onClick={()=>navigate("/admin/booking/details")}>View</button></td>
          </tr>
        </tbody>
      </table>
    </section>

  </main>
}
