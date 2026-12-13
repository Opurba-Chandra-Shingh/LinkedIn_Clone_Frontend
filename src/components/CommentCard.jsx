

const CommentCard = ({comment}) => {
    // console.log(comment);
    return (
        <div className="mx-6 my-4">
            <div className="flex items-center gap-2 mb-0.5">
                <div className="w-8 h-8 rounded-full overflow-hidden"><img src={comment.user.profileImage} alt="commenter photo" /></div>
                <div>
                    <div className="text-sm font-semibold">{comment.user.firstName} {comment.user.lastName}</div>
                    <div className="text-[10px] text-gray-500">{comment.user.headlines}</div>
                </div>
            </div>
            <div className="ml-10 text-sm">{comment.content}</div>
        </div>
    );
};

export default CommentCard;