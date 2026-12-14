import axios from "axios";
import moment from "moment";
import { useContext, useEffect, useState } from "react";
import { FaRegComment } from "react-icons/fa6";
import { VscThumbsup, VscThumbsupFilled } from "react-icons/vsc";
import { authDataContext } from "../context/AuthContext";
import { userDataContext } from "../context/UserContext";
import { IoMdSend } from "react-icons/io";
import CommentCard from "./CommentCard";
import AcceptModal from "./AcceptModal";


const PostCard = ({ post }) => {

    const [more, setMore] = useState(false);
    const { serverUrl } = useContext(authDataContext);
    const { getPosts, currentUser, mySentConnections, setMySentConnections, myPendingConnection } = useContext(userDataContext);
    const [likes, setLikes] = useState(post.like || []);

    const [newComment, setNewComment] = useState("");
    const [comments, setComments] = useState(post.comment || []);
    const [viewComment, setViewComment] = useState(false);

    const [showAcceptModal, setShowAcceptModal] = useState(false);






    const hndlLike = async (id) => {
        try {
            const res = await axios.get(`${serverUrl}/api/post/like/${id}`, { withCredentials: true });
            // console.log(res);
            setLikes(res.data.like);
        } catch (error) {
            console.log("Liked related error: ", error);
        }
    }

    const hndlCommnent = async (id) => {
        try {
            const res = await axios.post(`${serverUrl}/api/post/comment/${id}`, {
                content: newComment
            }, { withCredentials: true });

            // console.log(res);
            setComments(res.data.comment);
            setNewComment("");

        } catch (error) {
            console.log(error);

        }
    }



    useEffect(() => {
        getPosts()
    }, [likes, setLikes, comments])


    const sendConnection = async (id) => {
        console.log("receiver : ", id);
        try {
            const receiver = id;

            const res = await axios.get(`${serverUrl}/api/connection/send/${receiver}`, { withCredentials: true })
            console.log(res);
            // console.log(res.data.newConnection);

            setMySentConnections([...mySentConnections, res.data.newConnection])
            // console.log(mySentConnections);

        } catch (error) {
            console.log("send connection error ; ", error.response.data)
        }
    }





    return (
        <div className="bg-white w-full rounded-2xl flex flex-col gap-2 relative">

            {showAcceptModal && (
                <AcceptModal
                    post={post}
                    setShowAcceptModal={setShowAcceptModal}
                />
            )}

            <div className="flex justify-between items-center">
                <div className="flex gap-2 items-center mt-3 mx-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden"><img src={post.author.profileImage} alt="post owner profile" /></div>
                    <div>
                        <div className="font-semibold">{post.author.firstName} {post.author.lastName}</div>
                        <div className="text-gray-500 text-sm">{moment(post.createdAt).fromNow()}</div>
                    </div>
                </div>

                {/* <button onClick={()=>{sendConnection(post.author._id)}} className="p-1 px-3 mr-5 rounded-full bg-blue-600 text-white text-sm font-medium cursor-pointer">Connect</button> */}

                {
                    mySentConnections.some((connection) => connection.receiver == post.author._id && connection.status == "pending") ? <button className="p-1 px-3 mr-5 rounded-full border text-sm  cursor-pointer">
                        Request sent
                    </button> : mySentConnections.some((connection) => connection.receiver == post.author._id && connection.status == "accepted") ? <button className="p-1 px-3 mr-5 rounded-full border text-sm  cursor-pointer">
                        Connected
                    </button> : myPendingConnection.some((connection) => connection.sender == post.author._id && connection.status == "pending") ? <button className="p-1 px-3 mr-5 rounded-full border border-green-400 text-green-400 text-sm font-medium cursor-pointer" onClick={() => setShowAcceptModal(true)}>
                        Accept
                    </button>: myPendingConnection.some((connection) => connection.sender == post.author._id && connection.status == "accepted") ? <button className="p-1 px-3 mr-5 rounded-full border text-sm  cursor-pointer">
                        Connected
                    </button> : <button onClick={() => { sendConnection(post.author._id) }} className="p-1 px-3 mr-5 rounded-full bg-blue-600 text-white text-sm font-medium cursor-pointer">
                        Connect
                    </button>
                }
            </div>

            <div className="mx-3 mt-2">
                <div
                    className={`text-[14px] leading-[1.6] text-gray-800 whitespace-pre-line break-words ${more ? "" : "line-clamp-2"
                        }`}
                >
                    {post.description}
                </div>

                {post.description?.length > 100 && (
                    <button
                        type="button"
                        onClick={() => setMore(prev => !prev)}
                        className="mt-1 text-[13px] font-semibold text-gray-500 cursor-pointer hover:text-blue-600 transition-colors"
                    >
                        {more ? "See less" : "...see more"}
                    </button>
                )}
            </div>

            {
                post.image && <div className="bg-black">
                    <img src={post.image} alt="post image" className="w-full h-120 object-contain" />
                </div>
            }
            <div className="mx-5 pb-2">
                <div className="flex items-center gap-5">
                    <div className="flex items-center gap-1 cursor-pointer rounded-xl p-0.5 hover:bg-gray-200" onClick={() => { hndlLike(post._id) }}>{likes.includes(currentUser._id) ? <VscThumbsupFilled className="scale-x-[-1] text-xl text-blue-600" /> : <VscThumbsup className="scale-x-[-1] text-xl" />} <span className="text-gray-700">{likes.length}</span></div>
                    <div className="flex items-center gap-1 cursor-pointer rounded-xl p-0.5 hover:bg-gray-200" onClick={() => { setViewComment(prev => !prev) }}><FaRegComment className="text-lg" /> <span className="text-gray-700">{comments.length}</span></div>
                </div>

            </div>
            {
                viewComment && <div>
                    <div className="flex gap-2 items-center mx-4">
                        <div className="w-9 h-9 rounded-full overflow-hidden"><img src={currentUser.profileImage} alt="" /></div>
                        <div className="flex justify-between items-center border p-2 rounded-full w-full">
                            <div className="w-full"><input type="text" value={newComment} onChange={(e) => { setNewComment(e.target.value) }} placeholder="Add a comment..." className="w-full focus:outline-none" size={1} /></div>
                            <div className="cursor-pointer" onClick={() => { hndlCommnent(post._id) }}><IoMdSend className="text-2xl text-blue-600" /></div>
                        </div>
                    </div>
                    <div className="max-h-45 overflow-auto my-3">
                        {
                            comments.map((comment, indx) => <CommentCard key={indx} comment={comment}></CommentCard>)
                        }
                    </div>
                </div>
            }

        </div>
    );
};

export default PostCard;