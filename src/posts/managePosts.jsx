import axios from "axios";
import { useEffect, useState, useContext, use } from "react"
import Swal from "sweetalert2";
import { sideBarContext } from "../createContext";
import { Link, Navigate, useNavigate } from "react-router-dom"

export const ManagePosts = function(){

    const [posts,setPost] = useState([]);
    const [secondCopyOfPosts,setCopyPosts] = useState([]);

    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/posts').then((response)=>{
            setPost(response.data);
            setCopyPosts(response.data);
        }).catch((err)=>console.log(err))
    },[])

    const Navigate = useNavigate()

    const { openSideBar, setOpenSideBar } = useContext(sideBarContext)
    
    const handleSidebar = function(){
        setOpenSideBar(!openSideBar);
    }

    const handleDeletePost = function (postID) {
        if (!postID) {
            console.error("undefined");
            return;
        }

        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                confirmButton: "btn btn-success",
                cancelButton: "btn btn-danger"
            },
            buttonsStyling: false
        });

        swalWithBootstrapButtons.fire({
            title: "مطمئنی؟",
            text: `آیتم ${postID} قابلیت برگشت نداره`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "حذف شود",
            cancelButtonText: "کنسل",
            reverseButtons: true
        }).then((result) => {

            if (result.isConfirmed) {

                axios({
                    method: "DELETE",
                    url: `https://jsonplaceholder.typicode.com/posts/${postID}`
                }).then((res) => {

                        if (res.status === 200) {

                            const newPosts = posts.filter((p) => {
                                return p.id !== postID;
                            });

                            setPost(newPosts);

                            swalWithBootstrapButtons.fire({
                                title: "حذف شد!",
                                text: "پست حذف شد",
                                icon: "success"
                            });

                        } else {

                            swalWithBootstrapButtons.fire({
                                title: "ارور",
                                text: "لغو شد",
                                icon: "error"
                            });

                        }
                    })
                    .catch((error) => {
                        console.error(error);

                        swalWithBootstrapButtons.fire({
                            title: "ارور",
                            text: "خطایی در حذف پست رخ داد",
                            icon: "error"
                        });
                    });
            }
        });
    };

    const [uID,setUID] = useState()
    const handleSearchPost = function(){
        setPost(secondCopyOfPosts.filter((post)=>post.id == uID))

    }

    useEffect(()=>{
        handleSearchPost()
    },[uID])




    return(
        <div className="relative text-center my-6">
            <button className="absolute cursor-pointer right-6 top-0" onClick={handleSidebar}>
                <svg width="25px" height="25px" viewBox="0 0 24.33 24.33" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="style=stroke"><g id="menu-hamburger"><path id="vector (Stroke)" fillRule="evenodd" clipRule="evenodd" d="M2.23 6.082A0.71 0.71 0 0 1 3.041 5.271h18.247a0.71 0.71 0 0 1 0 1.521H3.041A1.014 1.014 0 0 1 2.23 6.082" fill="#000000"/><path id="vector (Stroke)_2" fillRule="evenodd" clipRule="evenodd" d="M2.23 12.165A1.014 1.014 0 0 1 2.94 11.455h18.247a0.71 0.71 0 0 1 0 1.521H3.041A1.014 1.014 0 0 1 2.332 12.266" fill="#000000"/><path id="vector (Stroke)_3" fillRule="evenodd" clipRule="evenodd" d="M2.23 18.247A1.014 1.014 0 0 1 2.94 17.538h18.247a0.71 0.71 0 0 1 0 1.521H3.041A1.014 1.014 0 0 1 2.332 18.349" fill="#000000"/></g></g></svg>
            </button>
            
            <div className="flex justify-center gap-68 my-4">
                <Link to = "/addPost"><button className="border-2 border-black p-1 text-white bg-blue-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                </button></Link>
                <input value={uID} onChange={(e)=>setUID(e.target.value)} placeholder="Enter name..." className=" p-1 text-white bg-blue-400 outline-none border-2 border-black" type="number" />
            </div>

            {posts.length?
            (
                <table className="w-170 mx-auto bg-orange-200 border-separate border-spacing-x-12 border-spacing-y-6 border-2 border-black">
                    <thead>
                        <tr>
                            <th className="text-blue-700">عملیات</th>
                            <th className="text-blue-700">توضیحات</th>
                            <th className="text-blue-700">عنوان</th>
                            <th className="text-blue-700">ایدی</th>
                        </tr>
                    </thead>
                    <tbody>
                    {posts?.map((post)=>{
                        return(
                            <tr key={post.id}>
                                <td className="text-blue-400 flex gap-4">
                                    <button onClick={()=>handleDeletePost(post.id)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg>
                                    </button>
                                    <button onClick={()=>Navigate(`/addPost/${post.id}`)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" class="size-6"><path strokeLinecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" /></svg>
                                    </button>
                                    <button onClick={()=>Navigate(`/comments/${post.id}`)}><svg width="24" height="24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.214 3.072c1.599-.32 3.702-.363 5.14 1.074a.5.5 0 01.146.354v11a.5.5 0 01-.854.354c-.843-.844-2.115-1.059-3.47-.92-1.344.14-2.66.617-3.452 1.013A.5.5 0 012 15.5v-11a.5.5 0 01.276-.447L2.5 4.5l-.224-.447.002-.001.004-.002.013-.006a5.116 5.116 0 01.22-.103 12.958 12.958 0 012.7-.869zM3 4.82v9.908c.846-.343 1.944-.672 3.074-.788 1.143-.118 2.387-.023 3.426.56V4.718c-1.063-.929-2.631-.956-4.09-.664A11.958 11.958 0 003 4.82z" clip-rule="evenodd"/><path fill-rule="evenodd" d="M14.786 3.072c-1.598-.32-3.702-.363-5.14 1.074A.5.5 0 009.5 4.5v11a.5.5 0 00.854.354c.844-.844 2.115-1.059 3.47-.92 1.344.14 2.66.617 3.452 1.013A.5.5 0 0018 15.5v-11a.5.5 0 00-.276-.447L17.5 4.5l.224-.447-.002-.001-.004-.002-.013-.006-.047-.023a12.582 12.582 0 00-.799-.34 12.96 12.96 0 00-2.073-.609z" clip-rule="evenodd"/></svg>                              </button>
                                </td>
                                <td className="text-blue-400">{post.body}</td>
                                <td className="text-blue-400">{post.title}</td>
                                <td className="text-blue-600 cursor-pointer underline"  onClick={()=>setUID(post.id)}>{post.id}</td>
                            </tr>
                        )
                    })}
                    </tbody>
                </table>
            ):(
                <h4> please wait</h4>
            )}
            
        </div>
    )
}