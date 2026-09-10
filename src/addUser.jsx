import { useEffect,useContext, useState } from "react"
import { sideBarContext } from "./createContext"
import { Navigate, useNavigate, useParams } from "react-router-dom"
import axios from "axios"

export const AddUser = function(){
    const { setOpenSideBar } = useContext(sideBarContext)
    const {userID} = useParams();
    useEffect(() => {
        setOpenSideBar(false)
    }, [])

    const [data,setData]=useState({
        username: "",
        name:"",
        email:""
    })

    const handlePostData = function(e){
        e.preventDefault()
        if(!userID){
            axios.post("https://jsonplaceholder.typicode.com/users",data)
            .then((data)=>{
                console.log(data)
            })
        }else if(userID){
            axios.put(`https://jsonplaceholder.typicode.com/users/${userID}`,data)
            .then((res)=>console.log(res))
        }
            

    }

    useEffect(()=>{
       axios.get(`https://jsonplaceholder.typicode.com/users/${userID}`)
       .then((res)=>{
        setData({
            username: res.data.username,
            name : res.data.name,
            email : res.data.email
        })
       }) 
    },[])

    const Navigate = useNavigate();

    return(
        
        <div className="flex items-center min-h-screen">
            <div className="bg-amber-500 border-2 flex flex-col text-center gap-3 border-black mx-auto w-fit p-5">

                <h2 className="text-white">{userID? "ویرایش کاربر" : "اضافه کردن کاربر"}</h2>

                <p className="bg-white text-right text-black border-2 outline-none border-black p-1"><input type="text" placeholder="یوزرنیم" value={data.username} onChange={(ele)=>{setData({...data,username:ele.target.value})}}/></p>

                <p className="bg-white text-black border-2 outline-none border-black p-1"><input type="text" placeholder="نام" value={data.name} onChange={(ele)=>{setData({...data,name:ele.target.value})}}/></p>

                <p className="bg-white text-black border-2 outline-none border-black p-1"><input type="text" placeholder="ایمیل" value={data.email} onChange={(ele)=>{setData({...data,email:ele.target.value})}}/></p>

                <div className="flex justify-around">
                    <button onClick={handlePostData} className="bg-amber-100 border-2 border-black py-2 px-4 rounded-2xl">تایید</button>
                    <button onClick={()=>Navigate(-1)} className="bg-amber-100 border-2 border-black py-2 px-4 rounded-2xl">لغو</button>
                </div>
            
            </div>
        </div>
    )
}