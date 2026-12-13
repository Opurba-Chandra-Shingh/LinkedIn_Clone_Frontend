
import { useContext, useState } from 'react';
import logo from '../assets/logo.svg'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { authDataContext } from '../context/AuthContext';
import { userDataContext } from '../context/UserContext';

const Signup = () => {

    const {setCurrentUser} = useContext(userDataContext);
    const [show, setShow] = useState(false);
    const navigate = useNavigate();
    const { serverUrl } = useContext(authDataContext);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [userName, setUserName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false)

    // const newuser = {
    //     firstName,
    //     lastName,
    //     userName,
    //     email,
    //     password
    // };

    const hndlSignup = async (e) => {
        e.preventDefault();
        console.log("serverUrl: ", serverUrl);
        setLoading(true);

        try {
            const resDB = await axios.post(`${serverUrl}/api/auth/signup`, {
                firstName,
                lastName,
                userName,
                email,
                password
            },{withCredentials:true});
            console.log(resDB.data.user);
            setCurrentUser(resDB.data.user);
            navigate('/')
            setFirstName("");
            setLastName("");
            setUserName("");
            setEmail("");
            setPassword("");
            setLoading(false);
            
        } catch (error) {
            console.log("signup error", error)
            setLoading(false);
        }
    }

    return (
        <div className='w-full min-h-screen bg-gray-100 pt-10 pl-10 flex flex-col gap-10'>
            <div className='h-8.5 w-34.5'>
                <img src={logo} alt="Linked-in logo" />
            </div>

            <form className='p-7 shadow-gray-300 shadow-2xl bg-white rounded-2xl w-full max-w-100 mx-auto flex flex-col gap-2' action="" onSubmit={hndlSignup}>
                <h1 className='text-3xl font-semibold'>Sign Up</h1>
                <div>
                    <label className='text-gray-700 font-medium'>First name</label>
                    <input className="w-full p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5" required name="firstName" type="text" value={firstName} onChange={(e) => { setFirstName(e.target.value) }} />
                </div>
                <div>
                    <label className='text-gray-700 font-medium'>Last name</label>
                    <input className="w-full p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5" required name="lastName" type="text" value={lastName} onChange={(e) => { setLastName(e.target.value) }} />
                </div>
                <div>
                    <label className='text-gray-700 font-medium'>Username</label>
                    <input className="w-full p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5" required name="userName" type="text" value={userName} onChange={(e) => { setUserName(e.target.value) }} />
                </div>
                <div>
                    <label className='text-gray-700 font-medium'>Email</label>
                    <input className="w-full p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5" required name="email" type="email" value={email} onChange={(e) => { setEmail(e.target.value) }} />
                </div>
                <div className='relative'>
                    <label className='text-gray-700 font-medium'>Password</label>
                    <input className="w-full p-0.5 bg-transparent border  rounded-sm mt-0.5" required name="password" type={show ? "text" : "password"} value={password} onChange={(e) => { setPassword(e.target.value) }} />
                    <span className='absolute top-7 right-3 text-blue-500 font-semibold cursor-pointer' onClick={() => setShow((prev) => !prev)}>{show ? "hide" : "show"}</span>
                </div>

                <button className='w-full text-white border-2 border-[#000000bf] p-1 rounded-full mt-2 bg-blue-400 cursor-pointer' type='submit'>{loading?"Loading...":"Signup"}</button>

                <p className='mx-auto cursor-pointer' onClick={() => { navigate('/login') }}>Already have an account? <span className='text-blue-600'>login</span></p>

            </form>


        </div>
    );
};

export default Signup;