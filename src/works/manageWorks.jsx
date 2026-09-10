import { useContext, useEffect, useState } from "react";
import { sideBarContext } from "../createContext";
import axios from "axios";

export const ManageWorks = function(){

    const [works,setWorks] = useState([]);

    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/todos').then((res)=>{
            setWorks(res.data)
        }).catch((err)=>{
            console.log(err.massage)
        })
    },[])

    const { openSideBar, setOpenSideBar } = useContext(sideBarContext)

    const handleSidebar = function(){
        setOpenSideBar(!openSideBar);
    }

    return(
        <div className="relative my-20">
            <button className="absolute right-6 -top-14 cursor-pointer" onClick={handleSidebar}>
                    <svg width="25px" height="25px" viewBox="0 0 24.33 24.33" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="style=stroke"><g id="menu-hamburger"><path id="vector (Stroke)" fillRule="evenodd" clipRule="evenodd" d="M2.23 6.082A0.71 0.71 0 0 1 3.041 5.271h18.247a0.71 0.71 0 0 1 0 1.521H3.041A1.014 1.014 0 0 1 2.23 6.082" fill="#000000"/><path id="vector (Stroke)_2" fillRule="evenodd" clipRule="evenodd" d="M2.23 12.165A1.014 1.014 0 0 1 2.94 11.455h18.247a0.71 0.71 0 0 1 0 1.521H3.041A1.014 1.014 0 0 1 2.332 12.266" fill="#000000"/><path id="vector (Stroke)_3" fillRule="evenodd" clipRule="evenodd" d="M2.23 18.247A1.014 1.014 0 0 1 2.94 17.538h18.247a0.71 0.71 0 0 1 0 1.521H3.041A1.014 1.014 0 0 1 2.332 18.349" fill="#000000"/></g></g></svg>
            </button>

            {works.length? (
                    <div className="grid grid-cols-2 gap-8 mx-8">
                        {works?.map((work)=>{
                            return(
                                <div key={work.title} className="cursor-default text-left flex flex-col gap-6  px-3 py-4 bg-pink-400 text-white rounded-lg border-pink-900 border-2">
                                    <div className="min-h-12">
                                        <span className="text-[20px] text-blue-700">Title:</span> {work.title}
                                    </div>

                                    <div>
                                        <span className="text-[20px] text-blue-700">Completed:</span> {work.completed
                                            ? "work was completed"
                                            : "work wasn't completed"
                                        }
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                ):(
                    <h4>please wait</h4>
                )}
            
        </div>
    )
}