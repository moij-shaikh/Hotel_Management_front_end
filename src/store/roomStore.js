import {create} from 'zustand'

const state=create((set)=>({
    rooms:[],
    fetchRoom: async ()=>{
        const req= await fetch('http://127.0.0.1:8000/room')
        const data = await req.json()
        set({
            rooms:data
        })
    }
}))

export default state