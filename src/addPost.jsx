import { useState,useContext,useEffect } from "react"
import { useNavigate,Navigate,useParams } from "react-router-dom"
import { sideBarContext } from "./createContext"
import axios from "axios"

export const AddPost = function(){
    const { setOpenSideBar } = useContext(sideBarContext)

    useEffect(() => {
        setOpenSideBar(false)
    }, [])

    const {postID} = useParams();

    const [data,setData]=useState({
        id:"",
        title: "",
        body:"",
    })

    const handlePostData = function(e){
        e.preventDefault()
        if(!postID){
            axios.post("https://jsonplaceholder.typicode.com/posts",data)
            .then((data)=>{
                console.log(data)
            })
        }else if(postID){
            axios.put(`https://jsonplaceholder.typicode.com/posts/${postID}`,data)
            .then((res)=>console.log(res))
        }
            

    }


    useEffect(()=>{
       axios.get(`https://jsonplaceholder.typicode.com/posts/${postID}`)
       .then((res)=>{
        setData({
            id:res.data.id,
            title : res.data.title,
            body : res.data.body
        })
       }) 
    },[postID])

    const Navigate =useNavigate()

    return(
        <div className="flex items-center min-h-screen">
            <div className="bg-amber-500 border-2 flex flex-col text-center gap-3 border-black mx-auto w-fit p-5">

                <h2 className="text-white">{postID? "ویرایش پست" : "اضافه کردن پست"}</h2>

                {/* <p className="bg-white text-black border-2 outline-none border-black p-1">
                    <select>
                        <option value="">کاربر</option>
                        {users?.map((u)=>{
                            return(
                                <option value={u.id} key={u.id}>{u.name}</option>
                            )
                        })}
                    </select>
                </p> */}

                <p className="bg-white text-black border-2 outline-none border-black p-1"><input type="text" placeholder="ایدی" value={data.id} onChange={(ele)=>{setData({...data,id:ele.target.value})}}/></p>

                <p className="bg-white text-right text-black border-2 outline-none border-black p-1"><input type="text" placeholder="عنوان" value={data.title} onChange={(ele)=>{setData({...data,title:ele.target.value})}}/></p>

                <p className="bg-white text-black border-2 outline-none border-black p-1"><input type="text" placeholder="توضیحات" value={data.body} onChange={(ele)=>{setData({...data,body:ele.target.value})}}/></p>

                <div className="flex justify-around">
                    <button onClick={handlePostData} className="bg-amber-100 border-2 border-black py-2 px-4 rounded-2xl">تایید</button>
                    <button onClick={()=>Navigate(-1)} className="bg-amber-100 border-2 border-black py-2 px-4 rounded-2xl">لغو</button>
                </div>
            
            </div>
        </div>
    )
}