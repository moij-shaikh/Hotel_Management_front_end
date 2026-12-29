import style from "./Users.module.css"
import { SearchIcon } from "lucide-react"

export default () => {
  return <main className={style.user_page}>
    <section className={style.page_heading}>
      <span>HOTEL MANAGEMENT</span>
      <h1>Users</h1>
      <p>Manage Registered users.</p>
    </section>

    <section className={style.search_sec}>
      <div className={style.search_box}>
        <SearchIcon size={20}/>
        <input type="text" placeholder="Search User name, ID or email ..."/>
      </div>
      <select>
        <option>All</option>
        <option>Blocked</option>
      </select>
    </section>

    <section className={style.table_sec}>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer Name</th>
            <th>Email</th>
            <th>Phone Number</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>01</td>
            <td>Tony Stark</td>
            <td>tony@stark.industry</td>
            <td>000-000-0000</td>
            <td>Active</td>
            <td><button className={style.table_btn}>Block</button></td>
          </tr>
        </tbody>
      </table>
    </section>
  </main>
}
