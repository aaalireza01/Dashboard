import axios from "axios"
import { useEffect, useState, useContext } from "react"
import { useNavigate, useParams,Navigate } from "react-router-dom"
import { sideBarContext } from "./createContext"

export const AddComment = function(){
    const { setOpenSideBar } = useContext(sideBarContext)
    useEffect(() => {
        setOpenSideBar(false)
    }, [])
    

    const {userID} = useParams()
    const Navigate = useNavigate()

    const [comment,setComment] = useState({
        id:"",
        name:"",
        body:""
    })
    useEffect(()=>{
        axios.get(`https://jsonplaceholder.typicode.com/comments/${userID}`).then((res)=>{
            setComment({
                id:res.data.id,
                name:res.data.name,
                body:res.data.body
            })
        })
    },[userID])

    const handlePostComment = function(e){
        e.preventDefault()
        axios.put(`https://jsonplaceholder.typicode.com/comments/${userID}`,comment).then((res)=>{
            console.log(res.data)
        })
    }
    
    
    return(
        <div className="flex items-center min-h-screen">
            <div className="bg-amber-500 border-2 flex flex-col text-center gap-3 border-black mx-auto w-fit p-5">

                <h2 className="text-white">کامنت</h2>

                <p className="bg-white text-right text-black border-2 outline-none border-black p-1"><input type="text" placeholder="عنوان" value={comment.id} onChange={(ele)=>{setComment({...comment,id:ele.target.value})}}/></p>

                <p className="bg-white text-black border-2 outline-none border-black p-1"><input type="text" placeholder="توضیحات" value={comment.name} onChange={(ele)=>{setComment({...comment,name:ele.target.value})}}/></p>

                <p className="bg-white text-black border-2 outline-none border-black p-1"><input type="text" placeholder="توضیحات" value={comment.body} onChange={(ele)=>{setComment({...comment,body:ele.target.value})}}/></p>

                <div className="flex justify-around">
                    <button onClick={handlePostComment} className="bg-amber-100 border-2 border-black py-2 px-4 rounded-2xl">تایید</button>
                    <button onClick={()=>Navigate(-1)} className="bg-amber-100 border-2 border-black py-2 px-4 rounded-2xl">لغو</button>
                </div>
            
            </div>
        </div>
    )
}