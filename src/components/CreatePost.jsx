import { useContext, useRef, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { userDataContext } from "../context/UserContext";
import { FaImages } from "react-icons/fa";
import axios from "axios";
import { authDataContext } from "../context/AuthContext";


const CreatePost = ({setPostCreate}) => {

    const {currentUser} = useContext(userDataContext);
    const {serverUrl} = useContext(authDataContext);
    const [loading, setLoading] = useState(false);

    const [description, setDescription] = useState("");

    const postImg = useRef();
    const [frontendPostImage, setFrontendPostImage] = useState("");
    const [backendPostImage, setBackendPostImage] = useState(null);

    const hndlPostImage = (e) =>{
        const file = e.target.files[0];
        setBackendPostImage(file);
        setFrontendPostImage(URL.createObjectURL(file));
    }

    const hndlPost = async()=>{

        setLoading(true);
        const formdata = new FormData();
        formdata.append("description",description);
        if(backendPostImage){
            formdata.append("image",backendPostImage);
        }

        try {
            const postRes = await axios.post(`${serverUrl}/api/post/create`,formdata,{withCredentials:true});
            console.log(postRes);
        } catch (error) {
            console.log(error);
            
        }
        setLoading(false);
    }

    return (
        <div className="absolute w-full h-full z-100 flex justify-center items-center">
            <div className="bg-gray-200 w-full h-full absolute z-200 opacity-70"></div>
            <div className="min-w-100 max-w-200 max-h-[90vh] bg-white absolute z-300 rounded-2xl overflow-auto">
                <div className="absolute top-3 z-200 right-4 cursor-pointer" onClick={() => { setPostCreate(false) }}><RxCross2 /></div>
                <div className="text-xl font-bold text-center py-3">Create post</div>
                <div className="h-[1px] bg-gray-300"></div>
                <div className="p-4">
                    <div className="flex gap-2">
                        <div className="w-10 h-10 rounded-full overflow-hidden"><img src={currentUser.profileImage} alt="" /></div>
                        <div className="font-semibold">{currentUser.firstName} {currentUser.lastName}</div>
                    </div>
                    <div className="mt-2">
                        <textarea name="description" rows={2} className="w-full resize-none border-none focus:outline-none font-medium" placeholder={`What's on your mind, ${currentUser.firstName}?`} value={description} onChange={(e)=>{setDescription(e.target.value)}}></textarea>
                    </div>
                    {frontendPostImage && <div>
                        <img src={frontendPostImage} alt="post img" className="w-full"/>
                    </div>}
                    <div className="flex justify-between items-center border border-gray-300 p-3 rounded-2xl mt-2">
                        <div className="font-semibold">Add to your post</div>
                        <input type="file" accept="image/*" ref={postImg} onChange={hndlPostImage} className="hidden"/>
                        <div className="cursor-pointer" onClick={()=>postImg.current.click()}><FaImages className="text-green-500 text-2xl" /></div>
                    </div>
                    <button className="w-full text-center border-2 bg-blue-500 rounded-full text-white cursor-pointer mt-3 font-semibold p-2" onClick={()=>{hndlPost()}} disabled={loading}>{loading?"loading...":"post"}</button>
                </div>
            </div>
        </div>
    );
};

export default CreatePost;