import { create } from 'zustand'

const admin_auth = create((set) => ({
    token: null,
    isLoggedIn: !!localStorage.getItem("admin_access_token"),
    login: async (username, password) => {
        const data = new URLSearchParams()
        data.append("username", username)
        data.append("password", password)
        const req = await fetch("http://127.0.0.1:8000/admin/login", {
            method: "POST",
            credentials: "include",
            body: data
        })
        const res = await req.json()
        if (!req.ok) {
            alert(res.detail)
            return
        }
        localStorage.setItem("admin_access_token",res.access_token)
        set({
            token:res.access_token,
            isLoggedIn:true
        })
    },
    logout:(set)=>{
        set({
            token:null,
            isLoggedIn:false
        })
        localStorage.removeItem("admin_access_token")
    }
}))

export default admin_auth