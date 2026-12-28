import style from "./Rooms.module.css";
import { Search,Pencil,Trash } from "lucide-react";
import { useNavigate } from "react-router";
export default () => {
  const navigate=useNavigate()
  return (
    <main className={style.room_page}>
      <section className={style.page_heading}>
        <span>HOTEL MANAGEMENT</span>
        <h1>Rooms</h1>
        <p>Manage room types, pricing and availability.</p>
      </section>

      <section className={style.page_cta}>
        <form className={style.search_form}>
          <div className={style.search_box}>
            <Search size={18} />
            <input
              type="text"
              name="room_id"
              placeholder="Search by room ID..."
            />
          </div>
          <select>
            <option value="all">All</option>
            <option value="single">Single</option>
            <option value="double">Double</option>
            <option value="suite">Suite</option>
          </select>
        </form>
        <button className={style.add_room_btn} onClick={()=>navigate("/admin/add/room")}>+ Add Room</button>
      </section>

      <section className={style.room_sec}>
        <div className={style.sec_heading}>
          <h2>Room Inventory</h2>
          <p>Overview of all hotel rooms</p>
        </div>
        <div className={style.room_tables}>
          <table>
            <thead>
              <tr>
                <th>Room ID</th>
                <th>Room Type</th>
                <th>Price / Night</th>
                <th>Status</th>
                <th>Actions</th>
                </tr>
            </thead>
            <tbody>
              <tr>
                <td className={style.row_id}>01</td>
                <td className={style.row_type }>Single</td>
                <td className={style.row_price }>120</td>
                <td className={style.row_status }><span>Available</span></td>
                <td className={style.row_cta}>
                  <button className={style.row_btn_edit} onClick={()=>navigate("/admin/edit/room")}><Pencil size={16}/> Edit</button>
                  <button className={style.row_btn_delete}>< Trash size={16}/>Save</button>
                </td>
              </tr>
            </tbody>
          </table>

        </div>
      </section>

    </main>
  );
};
