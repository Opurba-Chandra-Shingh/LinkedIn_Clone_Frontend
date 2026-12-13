import Nav from "../components/Nav.jsx";
import { FiCamera } from "react-icons/fi";
import { FaCirclePlus } from "react-icons/fa6";
import { useContext, useEffect } from "react";
import { userDataContext } from "../context/UserContext.jsx";
import EditProfile from "../components/EditProfile.jsx";
import { FaPen } from "react-icons/fa6";
import CreatePost from "../components/CreatePost.jsx";
import PostCard from "../components/PostCard.jsx";


const Home = () => {

    const { currentUser, editProfile, setEditProfile, postCreate, setPostCreate, posts } = useContext(userDataContext);

   

    console.log(posts);

    return (
        <div className="bg-gray-100 min-h-[100vh] relative">
            {editProfile && <EditProfile setEditProfile={setEditProfile}></EditProfile>}
            {postCreate && <CreatePost setPostCreate={setPostCreate}></CreatePost>}

            <Nav></Nav>
            <div className="flex flex-col gap-4 md:grid grid-cols-4 p-5">
                <div className="min-h-50 bg-white rounded-xl shadow-lg col-span-1 overflow-hidden relative">
                    <div className="w-full bg-gray-200 h-25 relative">
                        <img src={currentUser.coverImage} alt="" className="w-full h-full object-cover" />
                        <div className="absolute top-3 right-4 cursor-pointer" onClick={() => { setEditProfile(true) }}><FiCamera className="text-xl text-gray-700" /></div>
                    </div>
                    <div className="h-20 w-20 bg-gray-300 rounded-full border absolute top-17 left-8 overflow-hidden">
                        <img src={currentUser.profileImage} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute left-25 top-29 cursor-pointer" onClick={() => { setEditProfile(true) }}><FaCirclePlus className="text-blue-700" /></div>
                    <div className="mt-11 p-4 space-x-2">
                        <div className="font-semibold">{currentUser.firstName} {currentUser.lastName}</div>
                        <div className="text-sm">{currentUser.headlines || "Headlines"}</div>
                        <div className="text-sm">{currentUser.location}</div>
                        <button className='w-full text-center border-2 border-blue-400 rounded-full text-blue-400 cursor-pointer mt-3 flex items-center justify-center gap-3 font-semibold' onClick={() => { setEditProfile(true) }}>Edit Profile <FaPen /></button>
                    </div>


                </div>
                <div className="min-h-50 max-h-[90vh] bg-gray-100 rounded-xl col-span-2 overflow-auto">

                    <div className="bg-white p-3 rounded-2xl shadow-sm flex justify-around items-center gap-5">
                        <div className="w-10 h-10 rounded-full overflow-hidden"><img src={currentUser.profileImage} alt="User Profile" /></div>
                        <div className="bg-gray-100 p-2 rounded-full text-gray-500 w-full hover:bg-gray-200" onClick={()=>{setPostCreate(true)}}>What's on your mind, {currentUser.firstName}?</div>
                    </div>
                    <div className="flex flex-col gap-2 mt-3">
                        {
                            posts.map((post, indx)=>{
                                return <PostCard key={indx} post={post}></PostCard>
                            })
                        }
                    </div>

                </div>
                <div className="min-h-50 bg-white rounded-xl shadow-lg col-span-1">div3</div>
            </div>
        </div>
    );
};

export default Home;