import { useRef, useState, useEffect } from "react"
import { ManageUsers } from "./users/manageUsers"
import { ManagePosts } from "./posts/managePosts"
import { Gallery } from "./gallery/albums"
import { ManageWorks } from "./works/manageWorks"
import { SlideBar } from "./slideBar"
import { sideBarContext } from "./createContext"
import { BrowserRouter,Route,Routes } from "react-router-dom"
import { AddUser } from "./addUser"
import { AddPost } from "./addPost"
import { AddComment } from "./addComment"
import { Photoes } from "./gallery/photoes"

export const MainBody = function(){
    const [openSideBar , setOpenSideBar ] = useState(true)

    return(
        <BrowserRouter>
            <sideBarContext.Provider value={{openSideBar,setOpenSideBar}}>
                
                <div className={`${openSideBar?"flex flex-row-reverse":""}`}>
                    <SlideBar/>
                    <div className="flex-1 mx-auto text-center">
                        <Routes>
                            <Route path="/users" element={<ManageUsers/>}/>
                            <Route path="/posts" element={<ManagePosts/>}/>
                            <Route path="/gallery" element={<Gallery/>}/>
                            <Route path="/works" element={<ManageWorks/>}/>
                            <Route path="/addUser" element={<AddUser/>}>
                                <Route path=":userID" />
                            </Route>
                            <Route path="/addPost" element={<AddPost/>}>
                                <Route path=":postID" />
                            </Route>
                            <Route path="/comments" element={<AddComment/>}>
                                <Route path=":userID" />
                            </Route>
                            <Route path="/gallery/:albumID/photoes" element={<Photoes />} />
                        </Routes>
                    </div>
                </div>
                
            </sideBarContext.Provider>
        </BrowserRouter>
    )
}