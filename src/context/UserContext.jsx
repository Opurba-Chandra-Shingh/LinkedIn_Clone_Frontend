import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { authDataContext } from "./AuthContext";


// eslint-disable-next-line react-refresh/only-export-components
export const userDataContext = createContext();

const UserContext = ({children}) => {

    const {serverUrl} = useContext(authDataContext);
    const [currentUser, setCurrentUser] = useState(null);
    const [editProfile, setEditProfile] = useState(false);
    const [postCreate, setPostCreate] = useState(false);
    const [posts, setPosts] = useState([]);
    const [mySentConnections, setMySentConnections] = useState([]);
    const [myPendingConnection, setMyPendingConnection] = useState([]);


    const getCurrentUser = async()=>{
        try {
            const resDB = await axios.get(`${serverUrl}/api/user/currentuser`, {withCredentials:true});
            console.log(resDB.data.currentUser);
            setCurrentUser(resDB.data.currentUser);
        } catch (error) {
            console.log("Current user get related problem from fronted: ", error);
            setCurrentUser(null);
        }
    }

    const getMyConnections = async()=>{
        try {
            const res = await axios.get(`${serverUrl}/api/connection/getconnections`, {withCredentials:true});
            // console.log(res);
            
            const allConnections = res.data;

            const sentConnections = allConnections.filter((connection)=>connection.sender==currentUser._id);
            // console.log("sentConnections: ",sentConnections);
            setMySentConnections(sentConnections);


            const pendingConnections = allConnections.filter((connection)=>connection.receiver==currentUser._id);
            // console.log("pendingConnections: ",pendingConnections);
            setMyPendingConnection(pendingConnections);

        } catch (error) {
            console.log("Connection fetching related error: ", error);
            
        }
    }

    const onAcceptConnection = async (id) => {
        console.log("Accept connection:", id);

        try {
            const res = await axios.get(`${serverUrl}/api/connection/accept/${id}`, {withCredentials:true});
            console.log(res);
        } catch (error) {
            console.log(error.response)
        }

    }
    const onRejectConnection = async (id) => {
        console.log("Reject connection:", id);
        try {
            const res = await axios.get(`${serverUrl}/api/connection/reject/${id}`, {withCredentials:true});
            console.log(res);
        } catch (error) {
            console.log(error.response)
        }
    }

    const getPosts = async()=>{
        try {
            const res = await axios.get(`${serverUrl}/api/post/getposts`,{withCredentials:true});
            setPosts(res.data);
            getMyConnections();            
        } catch (error) {
            console.log(error);
            
        }
    }

    

    
    useEffect(()=>{
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getCurrentUser();
        getPosts();
    },[])


    const value = {
        currentUser, setCurrentUser, editProfile, setEditProfile, postCreate, setPostCreate, posts, setPosts, getPosts, mySentConnections, setMySentConnections, myPendingConnection, setMyPendingConnection, onAcceptConnection, onRejectConnection
    }

    return (
        <userDataContext.Provider value={value}>
            {children}
        </userDataContext.Provider>
    );
};

export default UserContext;