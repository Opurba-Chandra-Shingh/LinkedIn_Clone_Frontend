import { useContext, useState } from 'react';

import logo2 from '../assets/logo2.png'
import { IoNotifications, IoSearchSharp } from 'react-icons/io5';
import { IoMdHome } from 'react-icons/io';
import { HiUsers } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import { userDataContext } from '../context/UserContext.jsx';
import axios from 'axios';
import { authDataContext } from '../context/AuthContext.jsx';


const Nav = () => {

    const navigate = useNavigate();
    const { currentUser, setCurrentUser } = useContext(userDataContext);
    const { serverUrl } = useContext(authDataContext);
    const [showPopup, setShowPopup] = useState(false);

    const hndlLogOut = async () => {
        try {
            const resDB = await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
            setCurrentUser(null);
            console.log(resDB);
        } catch (error) {
            console.log("Logout error: ", error);

        }
    }

    return (
        <div className='w-full h-12 bg-white sticky top-0 z-50 shadow-[0_0_7px_#B4B4B4] flex justify-around  items-center lg:gap-70'>
            <div className='flex gap-10 items-center'>
                <img onClick={() => { navigate('/') }} src={logo2} alt="LinkedIn logo" className='w-8 cursor-pointer' />
                <form className='flex gap-1 items-center border border-0.5 rounded-sm bg-gray-100 w-[30vw] md:w-[20vw]'>
                    <div><IoSearchSharp /></div>
                    <input type="text" placeholder='Search' className='focus:outline-none w-[23vw] md:w-[17vw]' />
                </form>
            </div>
            <div className='flex gap-4 md:gap-7 relative'>

                {showPopup && <div className='absolute md:w-75 min-h-75 bg-white shadow-lg rounded-2xl top-12 flex flex-col gap-5 justify-center items-center p-6'>

                    <div className='w-15 h-15 rounded-full overflow-hidden cursor-pointer'>
                        <img src={currentUser.profileImage} alt="dp" />
                    </div>
                    <div>{`${currentUser.firstName} ${currentUser.lastName}`}</div>
                    <button className='w-full text-center border-2 border-blue-400 rounded-full text-blue-400 cursor-pointer'>View Profile</button>
                    <div className='w-full h-[1.5px] bg-gray-300'></div>
                    <div className='flex items-center gap-2 cursor-pointer w-full justify-start'>
                        <div className='text-xl'><HiUsers /></div>
                        <div className='text-sm'>My Network</div>
                    </div>
                    <button className='w-full text-center border-2 border-red-500 rounded-full text-red-500 cursor-pointer' onClick={hndlLogOut}>Log Out</button>

                </div>}


                <div className='hidden md:flex flex-col items-center cursor-pointer'>
                    <div className='text-xl'><IoMdHome /></div>
                    <div className='text-sm'>Home</div>
                </div>
                <div className='hidden md:flex flex-col items-center cursor-pointer'>
                    <div className='text-xl'><HiUsers /></div>
                    <div className='text-sm'>My Network</div>
                </div>
                <div className='flex flex-col items-center justify-center cursor-pointer'>
                    <div className='text-xl'><IoNotifications /></div>
                    <div className='hidden md:block text-sm'>Notification</div>
                </div>
                <div className='w-10 h-10 rounded-full overflow-hidden cursor-pointer' onClick={()=>{setShowPopup(prev=>!prev)}}>
                    <img src={currentUser.profileImage} alt="dp" />
                </div>
            </div>

        </div>
    );
};

export default Nav;