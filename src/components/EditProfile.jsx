import { RxCross2, RxCrossCircled } from "react-icons/rx";
import cover from "../assets/coverDefault.jpg"
import { FiCamera } from "react-icons/fi";
import dp from "../assets/dp.jpg"
import { FaCirclePlus } from "react-icons/fa6";
import { useContext, useRef, useState } from "react";
import { userDataContext } from "../context/UserContext";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";

const EditProfile = ({ setEditProfile }) => {

    const { currentUser } = useContext(userDataContext);
    const { serverUrl } = useContext(authDataContext);
    const [loading, setLoading] = useState(false);


    const profileImg = useRef();
    const coverImg = useRef();

    const [frontendProfileImage, setFrontendProfileImage] = useState(currentUser.profileImage || dp);
    const [backendProfileImage, setBackendProfileImage] = useState(null);

    const hndlProfileImg = (e) => {
        const file = e.target.files[0];
        setBackendProfileImage(file);
        setFrontendProfileImage(URL.createObjectURL(file))
    }

    const [frontendCoverImage, setFrontendCoverImage] = useState(currentUser.coverImage || cover);
    const [backendCoverImage, setBackendCoverImage] = useState(null);

    const hndlCover = (e) => {
        const file = e.target.files[0];
        console.log(file);
        setBackendCoverImage(file);
        setFrontendCoverImage(URL.createObjectURL(file));
    }


    const [firstName, setFirstName] = useState(currentUser.firstName || "");
    const [lastName, setLastName] = useState(currentUser.lastName || "");
    const [userName, setUserName] = useState(currentUser.userName || "");
    const [email, setEmail] = useState(currentUser.email || "");
    const [gender, setGender] = useState(currentUser.gender || "");
    const [location, setLocation] = useState(currentUser.location || "");
    const [headlines, setHeadlines] = useState(currentUser.headlines || "");



    const [skills, setSkills] = useState(currentUser.skills || []);
    const [newSkill, setNewSkill] = useState("");

    const hndlAddSkill = () => {
        if (newSkill && !skills.includes(newSkill)) {
            setSkills([...skills, newSkill]);
        }
        setNewSkill("");
    }

    const hndlRemoveSkill = (skill) => {
        if (skills.includes(skill)) {
            const updateSkills = skills.filter((item) => item !== skill);
            setSkills(updateSkills);
        }
    }



    const [education, setEducation] = useState(currentUser.education || []);
    const [newEducation, setNewEducation] = useState({
        college: "",
        degree: "",
        fieldOfStudy: ""
    });

    const hndlAddEducation = () => {
        if (newEducation.college && newEducation.degree && newEducation.fieldOfStudy) {
            setEducation([...education, newEducation]);
        }
        setNewEducation({
            college: "",
            degree: "",
            fieldOfStudy: ""
        })
    }

    const hndlRemoveEducation = (edu) => {
        if (education.includes(edu)) {
            const updatedEdu = education.filter((ed) => ed !== edu);
            setEducation(updatedEdu);
        }
    }



    const [experience, setExperience] = useState(currentUser.experience || []);
    const [newExperience, setNewExperience] = useState({
        title: '',
        company: '',
        description: ''
    });

    const hndlAddExperience = () => {
        if (newExperience.title && newExperience.company && newExperience.description) {
            setExperience([...experience, newExperience]);
        }
        setNewExperience({
            title: '',
            company: '',
            description: ''
        })
    }

    const hndlRemoveExperience = (exp) => {
        if (experience.includes(exp)) {
            const updatedExp = experience.filter((ex) => ex !== exp);
            setExperience(updatedExp);
        }
    }

    const hndlSaveProfile = async () => {
        setLoading(true);
        const formdata = new FormData();
        formdata.append("firstName", firstName);
        formdata.append("lastName", lastName);
        formdata.append("userName", userName);
        formdata.append("email", email);
        formdata.append("headlines", headlines);
        formdata.append("skills", JSON.stringify(skills));
        formdata.append("education", JSON.stringify(education));
        formdata.append("location", location);
        formdata.append("gender", gender);
        formdata.append("experience", JSON.stringify(experience));

        if (backendProfileImage) {
            formdata.append("profileImage", backendProfileImage);
        }
        if (backendCoverImage) {
            formdata.append("coverImage", backendCoverImage);
        }
        console.log("Profile image:", backendProfileImage);
        console.log("Cover image:", backendCoverImage);

        const updatedUser = await axios.put(`${serverUrl}/api/user/updateprofile`, formdata, { withCredentials: true })

        console.log(updatedUser);
        setLoading(false);

    }

    return (
        <div className="absolute h-full w-full z-100 flex items-center justify-center">
            <div className=" bg-gray-600 opacity-30 h-full w-full absolute"></div>
            <div className="h-150 min-w-80 bg-white absolute rounded-2xl overflow-hidden overflow-y-auto md:min-w-120">
                <div className="absolute top-3 z-200 right-4 cursor-pointer" onClick={() => { setEditProfile(false) }}><RxCross2 /></div>
                <div>
                    {/* Cover Photo */}
                    <input type="file" accept="image/*" ref={coverImg} className="hidden" onChange={hndlCover} />
                    <div className="w-full bg-gray-200 h-25 relative">
                        <img src={frontendCoverImage} alt="" className="w-full h-full object-cover" />
                        <div className="absolute top-18 right-4 cursor-pointer" onClick={() => coverImg.current.click()}><FiCamera className="text-xl text-gray-700" /></div>
                    </div>

                    {/* profile photo */}
                    <input type="file" accept="image/*" ref={profileImg} className="hidden" onChange={hndlProfileImg} />
                    <div className="h-20 w-20 bg-gray-300 rounded-full border absolute top-17 left-8 overflow-hidden">
                        <img src={frontendProfileImage} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute left-25 top-29 cursor-pointer" onClick={() => profileImg.current.click()}><FaCirclePlus className="text-blue-700" /></div>
                    <div className="m-3 mt-15 flex flex-col gap-2">
                        <div className="flex gap-2 items-center">

                            {/* First Name */}
                            <div className="flex-1">
                                <label className='text-gray-700 font-medium text-[13px]'><span>First Name:</span></label>
                                <input className="w-full p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5" name="firstName" type="text" size={1} value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                            </div>

                            {/* Last Name */}
                            <div className="flex-1">
                                <label className='text-gray-700 font-medium text-[13px]'><span>Last Name:</span></label>
                                <input className="w-full p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5" name="lastName" type="text" size={1} value={lastName} onChange={(e) => setLastName(e.target.value)} />
                            </div>
                        </div>

                        {/* User Name */}
                        <div className="">
                            <label className='text-gray-700 font-medium text-[13px]'><span>Username:</span></label>
                            <input className="w-full p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5" name="userName" type="text" size={1} value={userName} onChange={(e) => { setUserName(e.target.value) }} />
                        </div>

                        {/* Email */}
                        <div className="">
                            <label className='text-gray-700 font-medium text-[13px]'><span>Email:</span></label>
                            <input className="w-full p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5" name="email" type="email" size={1} value={email} onChange={(e) => { setEmail(e.target.value) }} />
                        </div>
                        <div className="flex gap-2 items-center">

                            {/* Gender */}
                            <div className="flex-1">
                                <label className='text-gray-700 font-medium text-[13px]'>
                                    <span>Gender:</span>
                                </label>

                                <select
                                    className="w-full p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5"
                                    name="gender"
                                    value={gender}
                                    onChange={(e) => { setGender(e.target.value) }}
                                    defaultValue=""
                                >
                                    <option value="" disabled>Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            {/* Location */}
                            <div className="flex-1">
                                <label className='text-gray-700 font-medium text-[13px]'><span>Location:</span></label>
                                <input className="w-full p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5" name="location" type="text" size={1} value={location} onChange={(e) => { setLocation(e.target.value) }} />
                            </div>
                        </div>

                        {/* Headlines */}
                        <div className="">
                            <label className='text-gray-700 font-medium text-[13px]'><span>Headline:</span></label>
                            <input className="w-full p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5" name="headlines" type="text" size={1} value={headlines} onChange={(e) => { setHeadlines(e.target.value) }} />
                        </div>

                        {/* Skills */}
                        <div className="border p-2 rounded-xl">
                            <label className='text-gray-700 font-medium text-[15px]'><span>Skils:</span></label>
                            {skills && <div className="flex flex-wrap gap-2 my-2">
                                {skills.map((skill, indx) => (
                                    <div key={indx} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-[13px] flex items-center justify-center gap-1">
                                        <span>{skill}</span>
                                        <div onClick={() => { hndlRemoveSkill(skill) }} className="cursor-pointer"><RxCrossCircled className="text-[16px]" /></div>
                                    </div>
                                ))}
                            </div>}
                            <div className="flex border rounded-md overflow-hidden">
                                <input className="w-full text-[14px] p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5 outline-0 border-none" name="location" type="text" placeholder="Add a skill" size={1} value={newSkill} onChange={(e) => { setNewSkill(e.target.value) }} />
                                <button className="text-[14px] px-1 bg-blue-400 text-white font-medium cursor-pointer" onClick={hndlAddSkill}>Add</button>
                            </div>
                        </div>

                        {/* Education */}
                        <div className="border p-2 rounded-xl">
                            <label className='text-gray-700 font-medium text-[15px]'><span>Educations:</span></label>
                            {education && <div className="flex flex-col gap-2 my-2">
                                {education.map((edu, indx) => (
                                    <div key={indx} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-[13px] flex items-center justify-between gap-1">
                                        <div>
                                            <div className="font-semibold">College : {edu.college}</div>
                                            <div>Degree : {edu.degree}</div>
                                            <div>Field Of Study : {edu.fieldOfStudy}</div>
                                        </div>
                                        <div onClick={() => { hndlRemoveEducation(edu) }} className="cursor-pointer"><RxCrossCircled className="text-[16px]" /></div>
                                    </div>
                                ))}
                            </div>}
                            <div className="flex flex-col gap-2">
                                <div className="flex border rounded-md overflow-hidden items-center px-2">
                                    <label className='text-gray-700 font-medium text-[13px]'><span>{"College:"}</span></label>
                                    <input className="w-full text-[14px] p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5 outline-0 border-none" name="college" type="text" placeholder="Add a college" size={1} value={newEducation.college} onChange={(e) => { setNewEducation({ ...newEducation, college: e.target.value }) }} />
                                </div>
                                <div className="flex border rounded-md overflow-hidden  items-center px-2">
                                    <label className='text-gray-700 font-medium text-[13px]'><span>{"Degree:"}</span></label>
                                    <input className="w-full text-[14px] p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5 outline-0 border-none" name="degree" type="text" placeholder="Add a degree" size={1} value={newEducation.degree} onChange={(e) => { setNewEducation({ ...newEducation, degree: e.target.value }) }} />
                                </div>
                                <div className="flex border rounded-md overflow-hidden  items-center px-2">
                                    <label className='text-gray-700 font-medium text-[13px]'><span>Field_Of_Study:</span></label>
                                    <input className="w-full text-[14px] p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5 outline-0 border-none" name="fieldOfStudy" type="text" placeholder="Add a Field_Of_Study" size={1} value={newEducation.fieldOfStudy} onChange={(e) => { setNewEducation({ ...newEducation, fieldOfStudy: e.target.value }) }} />
                                </div>
                                <button className="text-[14px] px-1 bg-blue-400 text-white font-medium cursor-pointer rounded-2xl" onClick={hndlAddEducation}>Add</button>
                            </div>
                        </div>
                        {/* Education */}
                        <div className="border p-2 rounded-xl">
                            <label className='text-gray-700 font-medium text-[15px]'><span>Experience:</span></label>
                            {experience && <div className="flex flex-col gap-2 my-2">
                                {experience.map((exp, indx) => (
                                    <div key={indx} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-[13px] flex items-center justify-between gap-1">
                                        <div>
                                            <div className="font-semibold">Title : {exp.title}</div>
                                            <div>Company : {exp.company}</div>
                                            <div>Description : {exp.description}</div>
                                        </div>
                                        <div onClick={() => { hndlRemoveExperience(exp) }} className="cursor-pointer"><RxCrossCircled className="text-[16px]" /></div>
                                    </div>
                                ))}
                            </div>}
                            <div className="flex flex-col gap-2">
                                <div className="flex border rounded-md overflow-hidden items-center px-2">
                                    <label className='text-gray-700 font-medium text-[13px]'><span>{"Title:"}</span></label>
                                    <input className="w-full text-[14px] p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5 outline-0 border-none" name="title" type="text" placeholder="Add title" size={1} value={newExperience.title} onChange={(e) => { setNewExperience({ ...newExperience, title: e.target.value }) }} />
                                </div>
                                <div className="flex border rounded-md overflow-hidden  items-center px-2">
                                    <label className='text-gray-700 font-medium text-[13px]'><span>{"Company:"}</span></label>
                                    <input className="w-full text-[14px] p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5 outline-0 border-none" name="company" type="text" placeholder="Add company" size={1} value={newExperience.company} onChange={(e) => { setNewExperience({ ...newExperience, company: e.target.value }) }} />
                                </div>
                                <div className="flex border rounded-md overflow-hidden  items-center px-2">
                                    <label className='text-gray-700 font-medium text-[13px]'><span>Description:</span></label>
                                    <input className="w-full text-[14px] p-0.5 bg-transparent border border-[#000000bf] rounded-sm mt-0.5 outline-0 border-none" name="description" type="text" placeholder="Add description" size={1} value={newExperience.description} onChange={(e) => { setNewExperience({ ...newExperience, description: e.target.value }) }} />
                                </div>
                                <button className="text-[14px] px-1 bg-blue-400 text-white font-medium cursor-pointer rounded-2xl" onClick={hndlAddExperience}>Add</button>
                            </div>
                            
                        </div>
                        <button className={`w-full text-center border-2 border-blue-400 rounded-full text-blue-400 cursor-pointer ${loading?'disabled':''}`} onClick={()=>{hndlSaveProfile()}}>{loading?"loading...":"Save"}</button>

                    </div>
                </div>
            </div>

        </div>
    );
};

export default EditProfile;