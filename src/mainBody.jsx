import { useRef, useState, useEffect } from "react"
let countur = 0
export const MainBody= function(){
    const [name, setName] = useState("")
    const inputRef = useRef();
    const handleChangeName= function(){
        setName(inputRef.current.value)
    }
    useEffect(()=>{
            inputRef.current.focus()
    },[])
    return(<div className="mx-auto w-fit flex flex-col gap-6 items-center p-6 border-4 border-black">
                <input type="text" ref={inputRef} className="outline-none p-1 border-2 border-amber-600"/>
                <div className="flex flex-row gap-9">
                    <button onClick={handleChangeName} className="border-2 border-amber-600 bg-amber-300 p-2">submit</button>
                    <button onClick={()=>{inputRef.current.value = ""}} className="border-2 border-amber-600 bg-amber-300 p-2">hide</button>
                </div>
                <p>{countur++}</p>
                <p>if number will grower means you lose</p>
            </div>
    )
}