import { createContext } from "react";


export const sideBarContext = createContext({
    openSideBar: true,
    setOpenSideBar: ()=>{}
})

