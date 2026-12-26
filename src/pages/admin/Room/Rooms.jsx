import style from "./Rooms.module.css";
import { Search } from "lucide-react";

export default () => {
  return (
    <>
      <main className={style.room_page}>
        <section className={style.search_sec}>
          <form className={style.search_form}>
            <div className={style.search_box}>
              <Search size={17} />
              <input
                type="text"
                name="room_id"
                placeholder="Enter Id to search room."
              />
            </div>
            <select>
              <option selected value="all">
                All Status
              </option>
              <option value="single">Single</option>
              <option value="double">Double</option>
              <option value="suite">Suite</option>
            </select>
          </form>
          <button>Add Room</button>
        </section>

        <section className={style.room_sec}>
          <div className={style.sec_heading}>
            <h2>Room Iventory</h2>
          </div>
          <table className={style.room_table}>
            <tr>
              <th>Room ID</th>
              <th>Type</th>
              <th>Price/Night</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

            <tr>
              <td className={style.row_id}>1</td>
              <td className={style.row_type}>Single</td>
              <td className={style.row_price}>120</td>
              <td className={style.row_status}>Available</td>
              <td className={style.row_cta}>
                <button className={style.row_btn_edit}>Edit</button>
                <button className={style.row_btn_delete}>Delete</button>
              </td>
            </tr>

          </table>
        </section>
      </main>
    </>
  );
};
