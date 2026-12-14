
import { useContext } from "react";
import { RxCross2 } from "react-icons/rx";
import { userDataContext } from "../context/UserContext";

const AcceptModal = ({ setShowAcceptModal, post }) => {

    const {onAcceptConnection, onRejectConnection} = useContext(userDataContext);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">

            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/50"
                onClick={() => setShowAcceptModal(false)}
            />

            {/* Drawer / Modal */}
            <div className="relative z-[101] bg-white w-[90%] max-w-sm rounded-2xl p-6 shadow-xl">

                <button
                    onClick={() => setShowAcceptModal(false)}
                    className="absolute top-4 right-4 text-xl text-gray-600"
                >
                    <RxCross2 />
                </button>

                <h2 className="text-lg font-semibold text-gray-800">
                    Connection Request
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                    Do you want to accept or reject this connection request?
                </p>

                <div className="flex gap-3 mt-6">

                    <button
                        onClick={()=>{onRejectConnection(post.author._id)}}
                        className="flex-1 py-2 rounded-full border border-red-500 text-red-500 font-medium hover:bg-red-50"
                    >
                        Reject
                    </button>

                    <button
                        onClick={()=>{onAcceptConnection(post.author._id)}}
                        className="flex-1 py-2 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700"
                    >
                        Accept
                    </button>

                </div>
            </div>
        </div>
    );
};

export default AcceptModal;
