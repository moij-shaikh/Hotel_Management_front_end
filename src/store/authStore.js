import {create} from 'zustand'

const authStore=create((set)=>({
    token:localStorage.getItem('access_token'),
    isLoggedIn:!(!localStorage.getItem("access_token")),
    login:(token)=>{
        localStorage.setItem('access_token',token)
        set({
            token:token,
            isLoggedIn:true
        })
    },
    logout:()=>{
        localStorage.removeItem("access_token")
        set({
            token:null,
            isLoggedIn:false
        })
    }
}))

export default authStore