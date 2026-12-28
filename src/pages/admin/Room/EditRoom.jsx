import style from "./EditRoom.module.css"
import { useState } from "react"

export default () => {
    const [roomType, setRoomType] = useState("")
    const [price, setPrice] = useState(null)
    const [roomStatus, setRoomStatus] = useState("")
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [image, setImage] = useState(null)
    return <main className={style.edit_room_page}>
        <form className={style.update_room_form}>
            <div className={style.form_row}>
                <label>Room Type</label>
                <select value={roomType} onChange={(e) => setRoomType(e.target.value)}>
                    <option value="single">Single</option>
                    <option value="double">Double</option>
                    <option value="suite">Suite</option>
                </select>
            </div>
            <div className={style.form_row}>
                <label >Room Status</label>

                <select value={roomStatus} onChange={(e) => setRoomStatus(e.target.value)}>
                    <option value="AVAILABLE">AVAILABLE</option>
                    <option value="OCCUPIED">OCCUPIED</option>
                    <option value="CLEANING">CLEANING</option>
                    <option value="MAINTENANCE">MAINTENANCE</option>
                </select>
            </div>

            <div className={style.form_row}>
                <label htmlFor="price">Price</label>
                <input id="price" type="text" value={price} onChange={(e) => setPrice(e.target.value)} />
            </div>
            <div className={style.form_row}>
                <label htmlFor="title">Title</label>
                <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            <div className={style.form_row}>
                <label>Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)}></textarea>
            </div>
            <div className={`${style.form_row} ${style.image_upload}`}>
                <label htmlFor="thumbnail">Thumbnail Image </label>
                <input type="file" id="thumbnail" onChange={e => setImage(e.target.files[0])} />
            </div>

        </form>


    </main>
}