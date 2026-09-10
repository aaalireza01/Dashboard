import { useContext } from "react"
import { sideBarContext } from "./createContext"
import { Link , NavLink} from "react-router-dom"


export const SlideBar = function(){
    const {openSideBar , setOpenSideBar} = useContext(sideBarContext)
    return(
        <div className={`mt-2 py-6 mr-6 w-38 whitespace-nowrap text-right text-xl h-fit bg-blue-500 text-white shadow-2xl shadow-blue-700 rounded-2xl ${openSideBar?"":"hidden"}`}>
            <NavLink to = "/users" className={({isActive})=>{return isActive?"bg-white text-black text-2xl w-full block":""}}><p className="py-2 px-6">کاربران</p></NavLink>
            <NavLink to = "/posts" className={({isActive})=>{return isActive?"bg-white text-black text-2xl w-full block":""}}><p className="py-2 px-6">پست ها</p></NavLink>
            <NavLink to = "/gallery" className={({isActive})=>{return isActive?"bg-white text-black text-2xl w-full block":""}}><p className="py-2 px-6">گالری</p></NavLink>
            <NavLink to = "/works" className={({isActive})=>{return isActive?"bg-white text-black text-2xl w-full block":""}}><p className="py-2 px-6">کارها</p></NavLink>
        </div>
    )
}