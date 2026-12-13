import moment from "moment";
import { useState } from "react";
import { FaRegComment } from "react-icons/fa6";
import { VscThumbsup } from "react-icons/vsc";


const PostCard = ({ post }) => {

    const [more, setMore] = useState(false);


    return (
        <div className="bg-white w-full rounded-2xl flex flex-col gap-2">
            <div className="flex gap-2 items-center mt-3 mx-3">
                <div className="w-12 h-12 rounded-full overflow-hidden"><img src={post.author.profileImage} alt="post owner profile" /></div>
                <div>
                    <div className="font-semibold">{post.author.firstName} {post.author.lastName}</div>
                    <div className="text-gray-500 text-sm">{moment(post.createdAt).fromNow()}</div>
                </div>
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
                    <div className="flex items-center gap-1 cursor-pointer rounded-xl p-0.5 hover:bg-gray-200"><VscThumbsup className="scale-x-[-1] text-xl" /> <span className="text-gray-700">12</span></div>
                    <div className="flex items-center gap-1 cursor-pointer rounded-xl p-0.5 hover:bg-gray-200"><FaRegComment className="text-lg"/> <span className="text-gray-700">12</span></div>
                </div>
            </div>
        </div>
    );
};

export default PostCard;